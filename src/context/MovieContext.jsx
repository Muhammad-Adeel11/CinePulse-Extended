import { createContext, useContext, useState, useEffect } from 'react';
import { searchMovies } from '../api/movieApi';

const MovieContext = createContext();

/**
 * MovieProvider owns ALL movie-search-related state:
 * search query, active filter, results, loading, and error.
 *
 * Before this, "searchTerm" and "filterType" had to be created in Home.jsx
 * and passed down as props through Navbar, SearchBar, and Filter (prop drilling).
 * Now any component anywhere in the tree can read or update this state directly
 * via the useMovieContext() hook, with zero props required.
 */
export const MovieProvider = ({ children }) => {
  const [query, setQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [filterType, setFilterType] = useState('');
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [hasSearched, setHasSearched] = useState(false);

  // Debounce: wait 500ms after the user stops typing before triggering a real API call
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedQuery(query), 500);
    return () => clearTimeout(timer);
  }, [query]);

  // Fetch whenever the debounced query or the filter type changes
  useEffect(() => {
    if (!debouncedQuery.trim()) {
      setMovies([]);
      setError(null);
      setHasSearched(false);
      return;
    }

    let isCancelled = false; // guards against a late/stale response overwriting a newer one

    const fetchMovies = async () => {
      setLoading(true);
      setError(null);
      setHasSearched(true);

      try {
        const results = await searchMovies(debouncedQuery, filterType);
        if (!isCancelled) setMovies(results);
      } catch (err) {
        if (!isCancelled) {
          setError(err.message);
          setMovies([]);
        }
      } finally {
        if (!isCancelled) setLoading(false);
      }
    };

    fetchMovies();

    return () => {
      isCancelled = true;
    };
  }, [debouncedQuery, filterType]);

  // Manual re-fetch used by the ErrorCard's Retry button
  const retry = () => {
    if (!debouncedQuery.trim()) return;
    setError(null);
    setLoading(true);
    searchMovies(debouncedQuery, filterType)
      .then((results) => setMovies(results))
      .catch((err) => {
        setError(err.message);
        setMovies([]);
      })
      .finally(() => setLoading(false));
  };

  const value = {
    query,
    setQuery,
    filterType,
    setFilterType,
    movies,
    loading,
    error,
    hasSearched,
    retry,
  };

  return <MovieContext.Provider value={value}>{children}</MovieContext.Provider>;
};

// Custom hook — components call useMovieContext() instead of importing MovieContext directly
export const useMovieContext = () => {
  const context = useContext(MovieContext);
  if (!context) {
    throw new Error('useMovieContext must be used within a MovieProvider');
  }
  return context;
};
