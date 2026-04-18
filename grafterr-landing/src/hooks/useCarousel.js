import { useState, useCallback, useRef, useEffect } from 'react';

const useCarousel = (totalItems, itemsPerView = 3) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const touchStartX = useRef(null);
  const touchEndX = useRef(null);

  const maxIndex = Math.max(0, totalItems - itemsPerView);

  const prev = useCallback(() => {
    setCurrentIndex((i) => Math.max(0, i - 1));
  }, []);

  const next = useCallback(() => {
    setCurrentIndex((i) => Math.min(maxIndex, i + 1));
  }, [maxIndex]);

  const goTo = useCallback(
    (index) => {
      setCurrentIndex(Math.min(Math.max(0, index), maxIndex));
    },
    [maxIndex]
  );

  // Reset index when itemsPerView changes (responsive)
  useEffect(() => {
    setCurrentIndex((i) => Math.min(i, maxIndex));
  }, [maxIndex]);

  const onTouchStart = useCallback((e) => {
    touchStartX.current = e.touches[0].clientX;
    touchEndX.current = null;
  }, []);

  const onTouchMove = useCallback((e) => {
    touchEndX.current = e.touches[0].clientX;
  }, []);

  const onTouchEnd = useCallback(() => {
    if (touchStartX.current === null || touchEndX.current === null) return;
    const diff = touchStartX.current - touchEndX.current;
    const threshold = 50;
    if (diff > threshold) next();
    else if (diff < -threshold) prev();
    touchStartX.current = null;
    touchEndX.current = null;
  }, [next, prev]);

  return {
    currentIndex,
    prev,
    next,
    goTo,
    canPrev: currentIndex > 0,
    canNext: currentIndex < maxIndex,
    onTouchStart,
    onTouchMove,
    onTouchEnd,
  };
};

export default useCarousel;
