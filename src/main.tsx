import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { CssBaseline } from '@mui/material';
import { AppThemeProvider } from './context/ThemeModeContext';
import App from './App';
import { FavoritesProvider } from './context/FavoritesContext';
import { ComparisonProvider } from './context/ComparisonContext';
import { ToastProvider } from './context/ToastContext';
import { HistoryProvider } from './context/HistoryContext';
import { MovieCacheProvider } from './context/MovieCacheContext';
import ErrorBoundary from './components/ErrorBoundary';
import ScrollToTop from './components/ScrollToTop';

history.scrollRestoration = 'manual';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary>
      <BrowserRouter>
        <AppThemeProvider>
          <CssBaseline />
          <ToastProvider>
            <MovieCacheProvider>
              <FavoritesProvider>
                <HistoryProvider>
                  <ComparisonProvider>
                    <App />
                    <ScrollToTop />
                  </ComparisonProvider>
                </HistoryProvider>
              </FavoritesProvider>
            </MovieCacheProvider>
          </ToastProvider>
        </AppThemeProvider>
      </BrowserRouter>
    </ErrorBoundary>
  </StrictMode>
);
