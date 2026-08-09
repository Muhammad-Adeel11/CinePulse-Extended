import { FaHeart, FaRegHeart } from 'react-icons/fa';
import { useFavorites } from '../../context/FavoritesContext';
import styles from './FavoriteButton.module.css';

const FavoriteButton = ({ movie }) => {
  const { isFavorite, toggleFavorite } = useFavorites();
  const active = isFavorite(movie.imdbID);

  const handleClick = (e) => {
    e.stopPropagation(); // don't trigger any parent card click handlers
    toggleFavorite(movie);
  };

  return (
    <button
      className={`${styles.btn} ${active ? styles.active : ''}`}
      onClick={handleClick}
      aria-label={active ? `Remove ${movie.Title} from favorites` : `Add ${movie.Title} to favorites`}
      aria-pressed={active}
    >
      {active ? <FaHeart size={15} /> : <FaRegHeart size={15} />}
    </button>
  );
};

export default FavoriteButton;
