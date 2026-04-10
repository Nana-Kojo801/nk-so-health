import React, { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { ConvexProvider, ConvexReactClient } from 'convex/react';
import { AppProvider } from '@/contexts/AppContext';
import App from './App.jsx';
import './index.css';

const convex = new ConvexReactClient(import.meta.env.VITE_CONVEX_URL || 'https://placeholder.convex.cloud');

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <ConvexProvider client={convex}>
        <AppProvider>
          <App />
        </AppProvider>
      </ConvexProvider>
    </BrowserRouter>
  </StrictMode>
);
