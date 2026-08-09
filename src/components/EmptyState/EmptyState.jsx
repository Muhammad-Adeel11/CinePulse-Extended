import { FaFilm } from 'react-icons/fa';
import styles from './EmptyState.module.css';

/**
 * Generic empty-state component reused in three places:
 * 1. Home page before any search has been made
 * 2. Home page when a search returns zero results
 * 3. Favorites page when nothing has been saved yet
 * Pass a custom icon/title/message for each case; falls back to sensible defaults.
 */
const EmptyState = ({ icon, title = 'No Movies Found', message = 'Try another search.' }) => {
  return (
    <div className={styles.wrapper}>
      {icon || <FaFilm size={36} color="var(--color-text-secondary)" />}
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.message}>{message}</p>
    </div>
  );
};

export default EmptyState;
