import { createContext, useContext, useState, useEffect } from 'react';

const FavoritesContext = createContext();

const STORAGE_KEY = 'cinepulse_favorites';

/**
 * FavoritesProvider owns the list of saved movies and persists it to localStorage.
 *
 * Without this context, favorites data would need to be lifted to App.jsx and passed
 * down as props to the Navbar (to show the count), every MovieCard (to show/toggle the
 * heart icon), and the Favorites page (to list them) — three separate prop chains for
 * one piece of state. With context, each of those components just calls useFavorites()
 * directly.
 */
export const FavoritesProvider = ({ children }) => {
  // Lazy initializer: reads localStorage only once, on first render
  const [favorites, setFavorites] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  // Persist to localStorage every time favorites changes
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
    } catch {
      // localStorage can fail in private browsing / storage-full edge cases —
      // fail silently rather than crashing the app over a non-critical feature
    }
  }, [favorites]);

  const isFavorite = (imdbID) => favorites.some((movie) => movie.imdbID === imdbID);

  const toggleFavorite = (movie) => {
    setFavorites((prev) =>
      prev.some((m) => m.imdbID === movie.imdbID)
        ? prev.filter((m) => m.imdbID !== movie.imdbID)
        : [...prev, movie]
    );
  };

  const removeFavorite = (imdbID) => {
    setFavorites((prev) => prev.filter((m) => m.imdbID !== imdbID));
  };

  const value = { favorites, isFavorite, toggleFavorite, removeFavorite };

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
};

export const useFavorites = () => {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error('useFavorites must be used within a FavoritesProvider');
  }
  return context;
};
