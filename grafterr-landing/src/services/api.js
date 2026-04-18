import contentData from '../data/content.json';

const simulateDelay = (min = 1000, max = 1500) => {
  const delay = Math.floor(Math.random() * (max - min + 1)) + min;
  return new Promise((resolve) => setTimeout(resolve, delay));
};

const withDelay = async (data) => {
  await simulateDelay();
  return data;
};

export const fetchHeroContent = () => withDelay(contentData.hero);

export const fetchFeaturesContent = () =>
  withDelay({
    ...contentData.featuresSection,
    carousel: contentData.carousel,
  });

export const fetchNavigation = () => withDelay(contentData.navigation);
