import { FaFilm, FaGithub, FaLinkedin } from 'react-icons/fa';
import styles from './Footer.module.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={`${styles.inner} container`}>
        <div className={styles.brand}>
          <FaFilm size={16} color="var(--color-accent)" />
          <span>CinePulse</span>
        </div>

        <p className={styles.credit}>
          Built by <strong>Your Name</strong> &middot; Powered by OMDb API
        </p>

        <div className={styles.socials}>
          <a href="#" aria-label="GitHub profile">
            <FaGithub size={16} />
          </a>
          <a href="#" aria-label="LinkedIn profile">
            <FaLinkedin size={16} />
          </a>
        </div>
      </div>

      <p className={styles.copyright}>© {currentYear} CinePulse. All rights reserved.</p>
    </footer>
  );
};

export default Footer;
