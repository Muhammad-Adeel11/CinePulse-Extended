import { useRef } from 'react';
import { FaSearch } from 'react-icons/fa';
import Hero from '../../components/Hero/Hero';
import Filter from '../../components/Filter/Filter';
import MovieGrid from '../../components/MovieGrid/MovieGrid';
import SkeletonCard from '../../components/SkeletonCard/SkeletonCard';
import ErrorCard from '../../components/ErrorCard/ErrorCard';
import EmptyState from '../../components/EmptyState/EmptyState';
import { useMovieContext } from '../../context/MovieContext';
import styles from './Home.module.css';

const Home = () => {
  // All search state comes from context — Home doesn't own or pass down
  // searchTerm/filterType itself anymore.
  const { movies, loading, error, hasSearched, retry } = useMovieContext();
  const resultsRef = useRef(null);

  const handleViewDetails = (imdbID) => {
    window.open(`https://www.imdb.com/title/${imdbID}`, '_blank', 'noopener,noreferrer');
  };

  const scrollToResults = () => {
    resultsRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const renderContent = () => {
    // 1. LOADING — always show skeleton cards, never a blank screen
    if (loading) {
      return (
        <div className={styles.grid}>
          {Array.from({ length: 10 }).map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      );
    }

    // 2. ERROR — friendly message + retry
    if (error) {
      return <ErrorCard message={error} onRetry={retry} />;
    }

    // 3. INITIAL STATE — before the user has searched anything yet
    if (!hasSearched) {
      return (
        <EmptyState
          icon={<FaSearch size={32} color="var(--color-text-secondary)" />}
          title="Start Exploring"
          message="Search for a movie, series, or episode above to get started."
        />
      );
    }

    // 4. ZERO RESULTS — search ran successfully but found nothing
    if (movies.length === 0) {
      return <EmptyState title="No Movies Found" message="Try another search." />;
    }

    // 5. SUCCESS
    return <MovieGrid movies={movies} onViewDetails={handleViewDetails} />;
  };

  return (
    <>
      <Hero onExploreClick={scrollToResults} />
      <main className={`${styles.main} container`} ref={resultsRef}>
        <Filter />
        <div className={styles.results}>{renderContent()}</div>
      </main>
    </>
  );
};

export default Home;
