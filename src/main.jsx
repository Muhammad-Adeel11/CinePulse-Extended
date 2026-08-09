import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import { MovieProvider } from './context/MovieContext';
import { FavoritesProvider } from './context/FavoritesContext';
import './styles/global.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <FavoritesProvider>
      <MovieProvider>
        <App />
      </MovieProvider>
    </FavoritesProvider>
  </React.StrictMode>
);
