import React from 'react';
import { createRoot } from 'react-dom/client';
import * as Sentry from '@sentry/react';
import posthog from 'posthog-js';
import App from './App';
import './styles.css';
import './theme-v3.css';
import './microinteractions.css';
import { installGlidePills } from './glidePills';

const redactText = (value: string) =>
  value
    .replace(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\\.[A-Z]{2,}/gi, '[redacted-email]')
    .replace(/(\\bBearer\\s+)[A-Za-z0-9._~+/-]+=*/gi, '$1[redacted-token]')
    .replace(/\\beyJ[A-Za-z0-9_-]{10,}\\.[A-Za-z0-9_-]{10,}(?:\\.[A-Za-z0-9_-]*)?\\b/g, '[redacted-token]')
    .replace(/((?:access_token|refresh_token)["']?\\s*[=:]\\s*["']?)[^&\\s"'\\x60]+/gi, '$1[redacted-token]');

const redactEvent = (value: unknown): unknown => {
  if (typeof value === 'string') return redactText(value);
  if (Array.isArray(value)) return value.map(redactEvent);
  if (value && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value).map(([key, nested]) => [
        key,
        /^(?:access_token|refresh_token|authorization)$/i.test(key)
          ? '[redacted-token]'
          : redactEvent(nested),
      ]),
    );
  }
  return value;
};

if (import.meta.env.PROD) {
  Sentry.init({
    dsn:
      import.meta.env.VITE_SENTRY_DSN ||
      'https://8d7f2900c1cd085e1528e0143cd01c4a@o4512630790356992.ingest.de.sentry.io/4512630793699408',
    environment: import.meta.env.MODE,
    release: import.meta.env.VITE_SENTRY_RELEASE || undefined,
    integrations: [Sentry.browserTracingIntegration()],
    tracesSampleRate: 0.1,
    dataCollection: {
      userInfo: false,
      cookies: false,
      httpHeaders: { request: false, response: false },
      httpBodies: [],
      urlQueryParams: false,
      genAI: { inputs: false, outputs: false },
      databaseQueryData: false,
      queues: false,
      graphQL: { document: false, variables: false },
    },
    beforeSend: (event) => redactEvent(event) as typeof event,
  });

  posthog.init('phc_Db6KzZdqQMASxjf4phEjLMGsu7tFpjZE58UbxpQeUaC6', {
    api_host: 'https://eu.i.posthog.com',
    persistence: 'memory',
    disable_session_recording: true,
    capture_pageview: 'history_change',
    respect_dnt: true,
    autocapture: false,
    capture_pageleave: false,
  });
}

const errorFallback = () => {
  const isSpanish =
    document.documentElement.lang === 'es' ||
    window.location.pathname.startsWith('/siege-institute/es/');
  return (
    <main
      role="alert"
      style={{
        minHeight: '100vh',
        display: 'grid',
        placeContent: 'center',
        gap: '1rem',
        padding: '2rem',
        color: '#edf2eb',
        background: '#10171b',
        textAlign: 'center',
        fontFamily: 'system-ui, sans-serif',
      }}
    >
      <h1>{isSpanish ? 'Algo ha salido mal' : 'Something went wrong'}</h1>
      <p>
        {isSpanish
          ? 'Se ha producido un error inesperado. Recarga la página para continuar.'
          : 'An unexpected error occurred. Reload the page to continue.'}
      </p>
      <button
        type="button"
        onClick={() => window.location.reload()}
        style={{
          justifySelf: 'center',
          minHeight: 44,
          padding: '0.7rem 1.2rem',
          border: '1px solid #b99a61',
          borderRadius: 4,
          color: '#edf2eb',
          background: 'transparent',
          cursor: 'pointer',
        }}
      >
        {isSpanish ? 'Recargar página' : 'Reload page'}
      </button>
    </main>
  );
};

const app = import.meta.env.PROD ? (
  <Sentry.ErrorBoundary fallback={errorFallback}>
    <App />
  </Sentry.ErrorBoundary>
) : (
  <App />
);

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>{app}</React.StrictMode>,
);

requestAnimationFrame(() => installGlidePills());
