import { contextBridge, ipcRenderer } from 'electron';

const electronAPI = {
  platform: process.platform,
  isElectron: true,
  llmTestConnection: (payload: { baseUrl: string; apiKey?: string; model?: string }) =>
    ipcRenderer.invoke('llm:test-connection', payload),
  llmChat: (payload: {
    baseUrl: string;
    apiKey?: string;
    model: string;
    messages: Array<{ role: 'system' | 'user' | 'assistant'; content: string }>;
    temperature?: number;
  }) => ipcRenderer.invoke('llm:chat', payload),
};

contextBridge.exposeInMainWorld('electronAPI', electronAPI);
