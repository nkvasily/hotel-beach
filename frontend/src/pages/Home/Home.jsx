// HOTEL_BEACH/frontend/src/pages/Home/Home.jsx

import { Link } from 'react-router-dom';
// import Button from '../../components/Button/Button';
import styles from './Home.module.css';

export default function Home() {
  return (
    <div className={styles.home}>
      {/* Hero-секция с картинкой */}
      <section className={styles.hero}>
        <div className={styles.heroOverlay}>
          <h1 className={styles.heroTitle}>
            Добро пожаловать в Hotel Beach
          </h1>
          <p className={styles.heroSubtitle}>
            Незабываемый отдых на берегу океана. Уютные номера, кристально чистая вода и пальмы прямо под окнами.
          </p>
          <Link to="/rooms" className={styles.heroButton}>
            Посмотреть номера
          </Link>
        </div>
      </section>

      {/* Блок преимуществ */}
      <section className={styles.features}>
        <div className={styles.feature}>
          <span className={styles.featureIcon}>🏖️</span>
          <h3>Первая линия</h3>
          <p>Прямой выход на пляж с белым песком</p>
        </div>
        <div className={styles.feature}>
          <span className={styles.featureIcon}>🌴</span>
          <h3>Тропический сад</h3>
          <p>Пальмы и бассейн на территории</p>
        </div>
        <div className={styles.feature}>
          <span className={styles.featureIcon}>✨</span>
          <h3>Комфорт</h3>
          <p>Уютные номера с видом на море</p>
        </div>
      </section>
    </div>
  );
}