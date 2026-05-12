import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';

// Security: Prevent libraries from trying to overwrite read-only window.fetch
if (typeof window !== 'undefined') {
  const nativeFetch = window.fetch;
  try {
    Object.defineProperty(window, 'fetch', {
      value: nativeFetch,
      writable: false,
      configurable: true
    });
  } catch (e) {
    // Already restricted, which is fine
  }
}

import App from './App.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
