import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';  // ✅ 引用 App，不是 Input

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);