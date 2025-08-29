import React from 'react';
import ReactDom from 'react-dom/client';
import App from './App.jsx';
import { ThemeProvider, useTheme } from './store/ThemeContext.jsx';

const root = ReactDom.createRoot(document.getElementById('root'));

root.render(
    <ThemeProvider>
        <App />
    </ThemeProvider>
);