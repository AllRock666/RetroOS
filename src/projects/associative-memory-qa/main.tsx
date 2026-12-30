import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '../../home/home.css';
import AssociativeMemoryPage from './AssociativeMemoryPage';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AssociativeMemoryPage />
  </StrictMode>
);
