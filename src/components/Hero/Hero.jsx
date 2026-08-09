import { FaPlay } from 'react-icons/fa';
import styles from './Hero.module.css';

const Hero = ({ onExploreClick }) => {
  return (
    <section className={styles.hero}>
      <div className={styles.overlay} />
      <div className={`${styles.content} container`}>
        <h1 className={styles.heading}>
          Feel Every <span>Story</span>
        </h1>
        <p className={styles.description}>
          Search thousands of movies, series, and episodes, and save your favorites —
          powered by real-time data from the OMDb database.
        </p>
        <button className={styles.cta} onClick={onExploreClick}>
          <FaPlay size={13} />
          Start Exploring
        </button>
      </div>
    </section>
  );
};

export default Hero;
