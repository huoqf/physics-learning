import { app, BrowserWindow, ipcMain, shell } from 'electron';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const isDev = !app.isPackaged;

interface LlmConnectionPayload {
  baseUrl: string;
  apiKey?: string;
  model?: string;
}

interface LlmChatPayload {
  baseUrl: string;
  apiKey?: string;
  model: string;
  messages: Array<{ role: 'system' | 'user' | 'assistant'; content: string }>;
  temperature?: number;
}

interface ModelsResponse {
  data?: Array<{ id?: string }>;
}

interface ChatCompletionResponse {
  choices?: Array<{ message?: { content?: string } }>;
}

function buildHeaders(apiKey?: string): Record<string, string> {
  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  const trimmed = apiKey?.trim();
  if (trimmed) {
    headers.Authorization = `Bearer ${trimmed}`;
  }
  return headers;
}

async function fetchWithTimeout(
  url: string,
  init: RequestInit,
  timeoutMs: number,
): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...init, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

ipcMain.handle('llm:test-connection', async (_event, payload: LlmConnectionPayload) => {
  const baseUrl = payload.baseUrl?.trim().replace(/\/+$/, '');
  if (!baseUrl) {
    return { ok: false, error: '请先填写 API Base URL' };
  }
  const headers = buildHeaders(payload.apiKey);
  const startedAt = Date.now();

  try {
    // 1. 优先探测 GET /models（Ollama / llama.cpp / 大部分云端均支持）
    const modelsRes = await fetchWithTimeout(
      `${baseUrl}/models`,
      { method: 'GET', headers },
      12000,
    );
    if (modelsRes.ok) {
      let availableModels: string[] = [];
      try {
        const json = (await modelsRes.json()) as ModelsResponse;
        availableModels = (json.data ?? [])
          .map((item) => item.id?.trim())
          .filter((id): id is string => Boolean(id));
      } catch {
        // 某些兼容服务返回非标准列表体，只要 2xx 即视为连通
      }
      return {
        ok: true,
        latencyMs: Date.now() - startedAt,
        availableModels,
      };
    }

    // 2. /models 非 2xx 时，若填写了 model 则尝试极简 chat 探活
    const model = payload.model?.trim();
    if (!model) {
      return {
        ok: false,
        error: `GET /models 返回 HTTP ${modelsRes.status}，请填写模型名后重试`,
      };
    }

    const pingRes = await fetchWithTimeout(
      `${baseUrl}/chat/completions`,
      {
        method: 'POST',
        headers,
        body: JSON.stringify({
          model,
          messages: [{ role: 'user', content: 'ping' }],
          max_tokens: 1,
        }),
      },
      12000,
    );
    if (!pingRes.ok) {
      return {
        ok: false,
        error: `接口返回 HTTP ${pingRes.status}，请检查地址、模型名或 API Key`,
      };
    }
    return {
      ok: true,
      latencyMs: Date.now() - startedAt,
      availableModels: [model],
    };
  } catch (err) {
    const message =
      err instanceof Error
        ? err.name === 'AbortError'
          ? '连接超时（12s），请检查服务是否已启动'
          : err.message
        : '未知网络错误';
    return { ok: false, error: message };
  }
});

ipcMain.handle('llm:chat', async (_event, payload: LlmChatPayload) => {
  const baseUrl = payload.baseUrl?.trim().replace(/\/+$/, '');
  const model = payload.model?.trim();
  if (!baseUrl || !model) {
    return { ok: false, error: '请先配置完整的 API Base URL 与模型名' };
  }

  try {
    const res = await fetchWithTimeout(
      `${baseUrl}/chat/completions`,
      {
        method: 'POST',
        headers: buildHeaders(payload.apiKey),
        body: JSON.stringify({
          model,
          messages: payload.messages,
          temperature: payload.temperature ?? 0.35,
        }),
      },
      120000,
    );
    if (!res.ok) {
      return { ok: false, error: `接口返回 HTTP ${res.status}` };
    }
    const data = (await res.json()) as ChatCompletionResponse;
    const content = data.choices?.[0]?.message?.content?.trim();
    if (!content) {
      return { ok: false, error: '大模型返回内容为空' };
    }
    return { ok: true, content };
  } catch (err) {
    const message =
      err instanceof Error
        ? err.name === 'AbortError'
          ? '请求超时（120s），本地量化推理较慢可稍后重试'
          : err.message
        : '未知网络错误';
    return { ok: false, error: message };
  }
});

function createWindow() {
  const preloadPath = path.join(__dirname, 'preload.js');

  const win = new BrowserWindow({
    width: 1280,
    height: 800,
    minWidth: 900,
    minHeight: 600,
    title: '物理学习',
    webPreferences: {
      preload: preloadPath,
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: false,
    },
    show: false,
  });

  if (isDev) {
    const devUrl = process.env.VITE_DEV_URL || 'http://localhost:5173';
    win.loadURL(devUrl);
    win.webContents.openDevTools();
  } else {
    win.loadFile(path.join(__dirname, '..', 'dist', 'index.html'));
  }

  win.once('ready-to-show', () => win.show());

  win.webContents.setWindowOpenHandler(({ url }) => {
    shell.openExternal(url);
    return { action: 'deny' };
  });
}

app.whenReady().then(() => {
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
