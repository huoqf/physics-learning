import { lazy, Suspense } from 'react';
import { HashRouter, Routes, Route, Outlet, Navigate, useParams } from 'react-router-dom';
import Layout from './app/Layout';

// 路由级代码分割：各页面按需加载，避免首屏打入全部页面与重型依赖
const HomePage = lazy(() => import('./pages/HomePage'));
const AnimationPage = lazy(() => import('./pages/AnimationPage'));
const GaokaoPage = lazy(() => import('./pages/GaokaoPage'));
const WrongPage = lazy(() => import('./pages/WrongPage'));
const KnowledgePage = lazy(() => import('./pages/KnowledgePage'));
const MasterModelsPage = lazy(() => import('./pages/MasterModelsPage'));
const VectorPlayground = lazy(() => import('./features/dev/VectorPlayground'));

function LegacyAnalysisRedirect() {
  const { id } = useParams<{ id: string }>();
  return <Navigate to={id ? `/gaokao?id=${encodeURIComponent(id)}` : '/gaokao'} replace />;
}

function RouteFallback() {
  return (
    <div className="w-full h-[60vh] flex items-center justify-center text-neutral-400">
      加载中…
    </div>
  );
}

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route element={<Suspense fallback={<RouteFallback />}> <Outlet /> </Suspense>}>
            <Route path="/" element={<HomePage />} />
            <Route path="/animation/:id" element={<AnimationPage />} />
            <Route path="/gaokao" element={<GaokaoPage />} />
            <Route path="/practice" element={<Navigate to="/gaokao" replace />} />
            <Route path="/analysis/:id" element={<LegacyAnalysisRedirect />} />
            <Route path="/wrong" element={<WrongPage />} />
            <Route path="/knowledge" element={<KnowledgePage />} />
            <Route path="/master-models" element={<MasterModelsPage />} />
          </Route>
        </Route>
        <Route
          path="/dev/playground"
          element={
            <Suspense fallback={<RouteFallback />}>
              <VectorPlayground />
            </Suspense>
          }
        />
      </Routes>
    </HashRouter>
  );
}
