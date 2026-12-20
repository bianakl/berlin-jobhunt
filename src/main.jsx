import React from 'react';
import ReactDOM from 'react-dom/client';
import { registerSW } from 'virtual:pwa-register';
import App from './App.jsx';
import market from './config/market';
import './index.css';

document.title = market.pageTitle;

// Keep long-lived tabs (desktop especially) from drifting out of sync with
// mobile installs: poll hourly for a new build and reload as soon as one
// is found, so both surfaces always run the same deployed version.
registerSW({
  immediate: true,
  onRegisteredSW(_url, registration) {
    if (!registration) return;
    // Check on every load and whenever the tab comes back into view, not
    // only hourly, so a deploy is picked up on the next visit.
    registration.update().catch(() => {});
    setInterval(() => registration.update().catch(() => {}), 60 * 60 * 1000);
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') registration.update().catch(() => {});
    });
  },
  onNeedRefresh() {
    window.location.reload();
  },
});

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
