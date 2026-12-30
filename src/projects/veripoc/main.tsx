import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '../../home/home.css';
import VeriPoCPage from './VeriPoCPage';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <VeriPoCPage />
  </StrictMode>
);
