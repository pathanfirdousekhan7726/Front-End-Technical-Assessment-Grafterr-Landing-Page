import { useState, useEffect, useCallback } from 'react';
import useCarousel from '../../hooks/useCarousel';
import styles from './Carousel.module.css';

const Carousel = ({ items, renderItem, showArrows = true }) => {
  const [itemsPerView, setItemsPerView] = useState(3);

  const getItemsPerView = useCallback(() => {
    const w = window.innerWidth;
    if (w < 640) return 1;
    if (w < 1024) return 2;
    return 3;
  }, []);

  useEffect(() => {
    const handle = () => setItemsPerView(getItemsPerView());
    handle();
    window.addEventListener('resize', handle);
    return () => window.removeEventListener('resize', handle);
  }, [getItemsPerView]);

  const {
    currentIndex,
    prev,
    next,
    canPrev,
    canNext,
    onTouchStart,
    onTouchMove,
    onTouchEnd,
  } = useCarousel(items.length, itemsPerView);

  const translateX = -(currentIndex * (100 / itemsPerView));

  return (
    <div className={styles.wrapper}>
      <div
        className={styles.track}
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
      >
        <div
          className={styles.inner}
          style={{
            transform: `translateX(${translateX}%)`,
            transition: `transform 300ms cubic-bezier(0.4,0,0.2,1)`,
          }}
        >
          {items.map((item, i) => (
            <div
              key={item.id || i}
              className={styles.slide}
              style={{ flex: `0 0 ${100 / itemsPerView}%` }}
            >
              {renderItem(item)}
            </div>
          ))}
        </div>
      </div>

      {showArrows && (
        <div className={styles.controls}>
          <button
            className={`${styles.arrow} ${!canPrev ? styles.disabled : ''}`}
            onClick={prev}
            disabled={!canPrev}
            aria-label="Previous"
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M12.5 5l-5 5 5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button
            className={`${styles.arrow} ${!canNext ? styles.disabled : ''}`}
            onClick={next}
            disabled={!canNext}
            aria-label="Next"
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M7.5 5l5 5-5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
};

export default Carousel;
