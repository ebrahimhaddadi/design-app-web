import React from 'react';
import { useInView } from '../../hooks/useInView';
import styles from './ExpertTeamCards.module.css';

const imageKeys = ["tile", "waterfalls", "curtain", "carpet", "sofa"];

export default function ExpertTeamCards() {
  const [ref, isInView] = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <div ref={ref} className={styles.container}>
      {imageKeys.map((key, index) => (
        <div
          key={index}
          className={`${styles.card} ${isInView ? styles.visible : ''}`}
          style={{ transitionDelay: `${index * 200}ms` }}
        >
          <img
            src={`/images/${key}.png`}
            alt={key}
            className={styles.image}
          />
        </div>
      ))}
    </div>
  );
}
