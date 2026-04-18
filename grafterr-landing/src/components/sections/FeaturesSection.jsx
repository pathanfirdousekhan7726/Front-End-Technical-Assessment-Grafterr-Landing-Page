import { useCallback } from 'react';
import useContent from '../../hooks/useContent';
import { fetchFeaturesContent } from '../../services/api';
import GradientText from '../ui/GradientText';
import Carousel from '../ui/Carousel';
import ProductCard from '../ui/ProductCard';
import { CardSkeleton } from '../ui/Skeleton';
import styles from './FeaturesSection.module.css';

const ErrorState = ({ message, onRetry }) => (
  <div className={styles.error}>
    <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
      <circle cx="24" cy="24" r="22" stroke="#f87171" strokeWidth="2" />
      <path d="M24 14v12M24 32v2" stroke="#f87171" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
    <p className={styles.errorMsg}>{message}</p>
    <button className={styles.retryBtn} onClick={onRetry}>
      Try Again
    </button>
  </div>
);

const FeaturesSection = () => {
  const fetchFn = useCallback(() => fetchFeaturesContent(), []);
  const { data, loading, error, retry } = useContent(fetchFn);

  return (
    <section className={styles.section} id="products">
      <div className={`container ${styles.inner}`}>
        <div className={styles.header}>
          {loading ? (
            <>
              <div className={styles.skeletonTitle} />
              <div className={styles.skeletonSubtitle} />
            </>
          ) : error ? null : data ? (
            <>
              <p className={styles.eyebrow}>Our Products</p>
              <h2 className={styles.title}>
                {data.title}{' '}
                <GradientText>{data.titleAccent}</GradientText>
              </h2>
              <div className={styles.dividerRow}>
                <div className={styles.divider} />
                <p className={styles.subtitle}>{data.subtitle}</p>
                <div className={styles.divider} />
              </div>
            </>
          ) : null}
        </div>

        <div className={styles.carouselWrap}>
          {loading && (
            <div className={styles.skeletonCards}>
              <CardSkeleton />
              <CardSkeleton />
              <CardSkeleton />
            </div>
          )}

          {error && <ErrorState message={error} onRetry={retry} />}

          {!loading && !error && data && (
            <Carousel
              items={data.products}
              showArrows={data.carousel?.showArrows ?? true}
              renderItem={(product) => <ProductCard product={product} />}
            />
          )}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
