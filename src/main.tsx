import React from 'react';
import { createRoot } from 'react-dom/client';
import { Theme } from '@astryxdesign/core/theme';
import { hondaTheme } from './theme';
import './styles.css';
import App from './App';

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <Theme theme={hondaTheme} mode="system">
      <App />
    </Theme>
  </React.StrictMode>,
);
