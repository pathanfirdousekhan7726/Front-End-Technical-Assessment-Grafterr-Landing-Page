import styles from './ProductCard.module.css';

const ProductCard = ({ product }) => {
  const { name, description, features, accentColor } = product;

  const iconMap = {
    'Point of Sale': (
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
        <rect x="4" y="6" width="28" height="20" rx="3" stroke={accentColor} strokeWidth="2" />
        <path d="M4 14h28" stroke={accentColor} strokeWidth="2" />
        <rect x="12" y="28" width="12" height="3" rx="1.5" fill={accentColor} opacity="0.6" />
        <rect x="9" y="17" width="5" height="5" rx="1" fill={accentColor} opacity="0.5" />
        <rect x="16" y="17" width="5" height="5" rx="1" fill={accentColor} opacity="0.5" />
        <rect x="23" y="17" width="4" height="5" rx="1" fill={accentColor} opacity="0.5" />
      </svg>
    ),
    'Self-Service': (
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
        <rect x="8" y="3" width="20" height="30" rx="4" stroke={accentColor} strokeWidth="2" />
        <circle cx="18" cy="28" r="2" fill={accentColor} opacity="0.6" />
        <path d="M13 8h10M13 12h6" stroke={accentColor} strokeWidth="2" strokeLinecap="round" />
        <circle cx="18" cy="19" r="4" stroke={accentColor} strokeWidth="1.5" opacity="0.8" />
        <path d="M18 17v2l1.5 1.5" stroke={accentColor} strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
    'Kitchen Management': (
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
        <path d="M6 10h24v16a2 2 0 01-2 2H8a2 2 0 01-2-2V10z" stroke={accentColor} strokeWidth="2" />
        <path d="M6 10V7a1 1 0 011-1h22a1 1 0 011 1v3" stroke={accentColor} strokeWidth="2" />
        <circle cx="12" cy="18" r="3" stroke={accentColor} strokeWidth="1.5" opacity="0.7" />
        <circle cx="24" cy="18" r="3" stroke={accentColor} strokeWidth="1.5" opacity="0.7" />
        <path d="M18 16v6" stroke={accentColor} strokeWidth="1.5" strokeLinecap="round" opacity="0.7" />
      </svg>
    ),
  };

  return (
    <article
      className={styles.card}
      style={{ '--accent': accentColor }}
    >
      <div className={styles.iconWrap}>
        {iconMap[name]}
      </div>
      <h3 className={styles.name}>{name}</h3>
      <p className={styles.description}>{description}</p>
      <ul className={styles.features}>
        {features.map((feat) => (
          <li key={feat} className={styles.featureItem}>
            <svg className={styles.check} width="14" height="14" viewBox="0 0 14 14" fill="none">
              <circle cx="7" cy="7" r="6" fill={accentColor} opacity="0.15" />
              <path d="M4.5 7l2 2 3-3" stroke={accentColor} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            {feat}
          </li>
        ))}
      </ul>
      <div className={styles.footer}>
        <a href="#" className={styles.learnMore}>
          Learn more
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
      </div>
    </article>
  );
};

export default ProductCard;
