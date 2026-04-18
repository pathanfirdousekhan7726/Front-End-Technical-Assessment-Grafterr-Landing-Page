import styles from './FloatingShape.module.css';

const FloatingShape = ({ type, color, size, width, height, position, animationDelay = 0 }) => {
  const style = {
    ...position,
    '--shape-color': color,
    '--anim-delay': `${animationDelay}s`,
  };

  if (type === 'circle') {
    style.width = size;
    style.height = size;
  } else {
    style.width = width;
    style.height = height;
  }

  return (
    <div
      className={`${styles.shape} ${type === 'circle' ? styles.circle : styles.rectangle}`}
      style={style}
      aria-hidden="true"
    />
  );
};

export default FloatingShape;
