import { FaFilm, FaSearch, FaHeart } from 'react-icons/fa';
import { useMovieContext } from '../../context/MovieContext';
import { useFavorites } from '../../context/FavoritesContext';
import styles from './Navbar.module.css';

// currentPage / onNavigate stay as simple one-level props from App —
// query/setQuery and favorites both come straight from context instead.
const Navbar = ({ currentPage, onNavigate }) => {
  const { query, setQuery } = useMovieContext();
  const { favorites } = useFavorites();

  return (
    <header className={styles.navbar}>
      <div className={`${styles.inner} container`}>
        <button className={styles.logo} onClick={() => onNavigate('home')} aria-label="Go to home">
          <FaFilm size={22} color="var(--color-accent)" />
          <span>
            Cine<span className={styles.highlight}>Pulse</span>
          </span>
        </button>

        <div className={styles.searchWrap}>
          <FaSearch className={styles.searchIcon} size={14} />
          <input
            type="text"
            placeholder="Search movies..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className={styles.searchInput}
            aria-label="Search movies"
          />
        </div>

        <button
          className={`${styles.favBtn} ${currentPage === 'favorites' ? styles.activeFav : ''}`}
          onClick={() => onNavigate('favorites')}
          aria-label={`View favorites, ${favorites.length} saved`}
        >
          <FaHeart size={16} />
          {favorites.length > 0 && <span className={styles.favCount}>{favorites.length}</span>}
        </button>
      </div>
    </header>
  );
};

export default Navbar;
