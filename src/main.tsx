import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './app/App';
import { setupApi } from './app/setupApi';
import AppProviders from './app/providers/AppProviders';
import './shared/styles/base.scss';

setupApi();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AppProviders>
      <App />
    </AppProviders>
  </StrictMode>,
);
