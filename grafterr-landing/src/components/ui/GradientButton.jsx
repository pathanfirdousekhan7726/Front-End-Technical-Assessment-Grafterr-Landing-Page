import styles from './GradientButton.module.css';

const GradientButton = ({ children, href, onClick, className = '', size = 'md' }) => {
  const cls = `${styles.btn} ${styles[size]} ${className}`;

  if (href) {
    return (
      <a href={href} className={cls}>
        <span className={styles.label}>{children}</span>
      </a>
    );
  }

  return (
    <button className={cls} onClick={onClick}>
      <span className={styles.label}>{children}</span>
    </button>
  );
};

export default GradientButton;
