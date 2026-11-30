import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import { AppErrorBoundary } from './components/AppErrorBoundary.tsx';
import './index.css';

const rootEl = document.getElementById('root');
if (rootEl) {
  createRoot(rootEl).render(
    <AppErrorBoundary>
      <App />
    </AppErrorBoundary>,
  );
}

if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    try {
      navigator.serviceWorker
        .register('./sw.js')
        .then((registration) => {
          registration.update().catch(() => {});
        })
        .catch(() => {
          // Bỏ qua lỗi đăng ký Service Worker ở môi trường sandbox không hỗ trợ
        });
    } catch {
      // Bỏ qua lỗi bảo mật trình duyệt
    }
  });
}
