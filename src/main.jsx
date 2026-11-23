import React from 'react';
import { createRoot } from 'react-dom/client';
import { html } from './lib/html.js';
import App from './App.jsx';
import './index.css';

createRoot(document.getElementById('root')).render(html`<${React.StrictMode}><${App} /><//>`);
