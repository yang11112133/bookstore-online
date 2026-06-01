import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { GoogleOAuthProvider } from '@react-oauth/google';
import App from './App';
import './styles.css';

createRoot(document.getElementById('root')).render(
  <GoogleOAuthProvider clientId="622890017583-7lrij9snco22cl4uqpvlbr946if5hcgr.apps.googleusercontent.com">
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </GoogleOAuthProvider>
);