import styles from './Skeleton.module.css';

const Skeleton = ({ width = '100%', height = '20px', rounded = false, className = '' }) => {
  return (
    <div
      className={`${styles.skeleton} ${rounded ? styles.rounded : ''} ${className}`}
      style={{ width, height }}
      aria-hidden="true"
    />
  );
};

export const HeroSkeleton = () => (
  <div className={styles.heroSkeleton}>
    <Skeleton width="60%" height="16px" className={styles.mb2} />
    <Skeleton width="80%" height="56px" className={styles.mb2} />
    <Skeleton width="70%" height="56px" className={styles.mb3} />
    <Skeleton width="90%" height="20px" className={styles.mb2} />
    <Skeleton width="75%" height="20px" className={styles.mb4} />
    <Skeleton width="160px" height="52px" rounded />
  </div>
);

export const CardSkeleton = () => (
  <div className={styles.cardSkeleton}>
    <Skeleton width="100%" height="200px" className={styles.mb3} />
    <Skeleton width="60%" height="24px" className={styles.mb2} />
    <Skeleton width="100%" height="16px" className={styles.mb1} />
    <Skeleton width="90%" height="16px" className={styles.mb1} />
    <Skeleton width="80%" height="16px" className={styles.mb3} />
    <Skeleton width="50%" height="14px" className={styles.mb1} />
    <Skeleton width="55%" height="14px" className={styles.mb1} />
  </div>
);

export default Skeleton;
