import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { createGlobalStyle } from 'styled-components';

const GlobalStyle = createGlobalStyle`
  :root {
    --primary-blue: #1a237e;
    --accent-yellow: #fbc02d;
    --dark-blue: #0d47a1;
    --dark-yellow: #f9a825;
  }

  body {
    margin: 0;
    font-family: 'Arial', sans-serif;
  }

  .main-content {
    margin-top: 80px;
    padding: 20px;
  }
`;

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <GlobalStyle />
    <App />
  </React.StrictMode>
);