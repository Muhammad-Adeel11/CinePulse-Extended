import { filterOptions } from '../../constants/filters';
import { useMovieContext } from '../../context/MovieContext';
import styles from './Filter.module.css';

// No props at all — this component previously required "activeFilter" and
// "onFilterChange" to be passed down from Home. Now it talks to MovieContext directly.
const Filter = () => {
  const { filterType, setFilterType } = useMovieContext();

  return (
    <div className={styles.filterGroup} role="group" aria-label="Filter movies by type">
      {filterOptions.map((option) => (
        <button
          key={option.value}
          className={`${styles.filterBtn} ${filterType === option.value ? styles.active : ''}`}
          onClick={() => setFilterType(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
};

export default Filter;
