import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './home/styles.css';
import App from './home/page';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
