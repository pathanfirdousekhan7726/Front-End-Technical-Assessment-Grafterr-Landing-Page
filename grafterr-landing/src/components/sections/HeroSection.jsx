import { useCallback } from 'react';
import useContent from '../../hooks/useContent';
import { fetchHeroContent } from '../../services/api';
import GradientText from '../ui/GradientText';
import GradientButton from '../ui/GradientButton';
import FloatingShape from '../ui/FloatingShape';
import { HeroSkeleton } from '../ui/Skeleton';
import styles from './HeroSection.module.css';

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

const HeroSection = () => {
  const fetchFn = useCallback(() => fetchHeroContent(), []);
  const { data, loading, error, retry } = useContent(fetchFn);

  return (
    <section className={styles.hero} id="hero">
      <div className={styles.bgGlow} aria-hidden="true" />
      <div className={styles.bgGrid} aria-hidden="true" />

      {/* Floating shapes always rendered for visual polish */}
      <FloatingShape type="circle" color="#2DD4BF" size={130} position={{ top: '12%', right: '7%' }} animationDelay={0} />
      <FloatingShape type="rectangle" color="#FB923C" width={80} height={130} position={{ bottom: '18%', right: '4%' }} animationDelay={1.5} />
      <FloatingShape type="circle" color="#2DD4BF" size={60} position={{ top: '60%', left: '2%' }} animationDelay={3} />
      <FloatingShape type="circle" color="#3B82F6" size={40} position={{ top: '25%', left: '6%' }} animationDelay={2} />

      <div className={`container ${styles.content}`}>
        {loading && <HeroSkeleton />}

        {error && <ErrorState message={error} onRetry={retry} />}

        {!loading && !error && data && (
          <div className={styles.textBlock}>
            <div className={styles.badge}>
              <span className={styles.badgeDot} />
              Restaurant Technology Platform
            </div>

            <h1 className={styles.headline}>
              {data.headlinePrefix}{' '}
              <GradientText>{data.headlineGradient}</GradientText>
              {data.headlineSuffix && (
                <>
                  {' '}
                  <span>{data.headlineSuffix}</span>
                </>
              )}
            </h1>

            <p className={styles.subheadline}>{data.subheadline}</p>

            <div className={styles.actions}>
              <GradientButton href={data.cta.href} size="lg">
                {data.cta.label}
              </GradientButton>
              <a href="#products" className={styles.secondaryLink}>
                See how it works
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                  <path d="M3.75 9h10.5M9.75 4.5l4.5 4.5-4.5 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </div>

            <div className={styles.stats}>
              {[
                { value: '10,000+', label: 'Restaurants' },
                { value: '99.9%', label: 'Uptime' },
                { value: '24/7', label: 'Support' },
              ].map((s) => (
                <div key={s.label} className={styles.stat}>
                  <span className={styles.statValue}>{s.value}</span>
                  <span className={styles.statLabel}>{s.label}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default HeroSection;
