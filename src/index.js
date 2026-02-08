import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import { ThemeProvider } from './context/ThemeContext';
import { TemperatureProvider } from './context/TemperatureContext';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <ThemeProvider>
    <TemperatureProvider>
      <App />
    </TemperatureProvider>
  </ThemeProvider>
);
