import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import './index.css';
import App from '@/app/App';
import { restoreSession } from '@/app/tasks/restoreSession';
import { getSessionToken } from '@/lib/sessionToken';
import { isLoginLocation } from '@/navigation/loginLocation';
import { syncSearchLocation } from '@/navigation/syncSearchLocation';
import { store } from '@/store';

const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error('Root element was not found');
}

const start = async () => {
  const isLoginPage = isLoginLocation(window.location.search);

  if (!isLoginPage) {
    await restoreSession();

    const sessionToken = getSessionToken();
    const stopLocationSync = syncSearchLocation(store);

    const checkRestoredSession = (event: PageTransitionEvent) => {
      if (event.persisted && sessionToken !== getSessionToken()) {
        window.location.reload();
      }
    };

    window.addEventListener('pageshow', checkRestoredSession);

    if (import.meta.hot) {
      import.meta.hot.dispose(() => {
        stopLocationSync();
        window.removeEventListener('pageshow', checkRestoredSession);
      });
    }
  }

  createRoot(rootElement).render(
    <StrictMode>
      <Provider store={store}>
        <App isLoginPage={isLoginPage} />
      </Provider>
    </StrictMode>,
  );
};

start();
