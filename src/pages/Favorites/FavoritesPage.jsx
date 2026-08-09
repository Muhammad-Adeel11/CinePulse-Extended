import { FaHeart } from 'react-icons/fa';
import MovieGrid from '../../components/MovieGrid/MovieGrid';
import EmptyState from '../../components/EmptyState/EmptyState';
import { useFavorites } from '../../context/FavoritesContext';
import styles from './FavoritesPage.module.css';

const FavoritesPage = () => {
  const { favorites } = useFavorites();

  const handleViewDetails = (imdbID) => {
    window.open(`https://www.imdb.com/title/${imdbID}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <main className={`${styles.main} container`}>
      <div className={styles.header}>
        <h1 className={styles.title}>My Favorites</h1>
        <p className={styles.subtitle}>
          {favorites.length > 0
            ? `${favorites.length} movie${favorites.length > 1 ? 's' : ''} saved`
            : 'Your saved movies will appear here'}
        </p>
      </div>

      {favorites.length === 0 ? (
        <EmptyState
          icon={<FaHeart size={36} color="var(--color-accent)" />}
          title="No Favorites Yet"
          message="Tap the heart icon on any movie card to save it here."
        />
      ) : (
        <MovieGrid movies={favorites} onViewDetails={handleViewDetails} />
      )}
    </main>
  );
};

export default FavoritesPage;
