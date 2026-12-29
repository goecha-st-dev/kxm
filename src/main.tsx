import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/inter';
import './index.css';
import App from './App';
import { StartupBoundary } from '@/components/layout/StartupBoundary';

createRoot(document.getElementById('root')!).render(<StrictMode><StartupBoundary><App /></StartupBoundary></StrictMode>);

if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    const worker = new URL('./sw.js', document.baseURI);
    navigator.serviceWorker.register(worker, { updateViaCache: 'none' }).catch(() => {
      // Installation is optional; a registration failure must not block the browser experience.
    });
  }, { once: true });
}
