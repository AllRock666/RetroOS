import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { Kernel } from './os/Kernel';
import { registerSystemApps } from './os/systemApps';
import { ErrorBoundary } from './ErrorBoundary';

// Initialize the Operating System Kernel
try {
  Kernel.init();
  registerSystemApps();
} catch (e) {
  console.error('Failed to initialize OS:', e);
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </StrictMode>,
)
