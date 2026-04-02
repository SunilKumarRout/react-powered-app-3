// Task 1: CSS Modules 
// Import the module as an object — each key is a class name from the file.

import styles from "./Card.module.css";

function Card({ title, description, badge }) {
  return (
    // className={styles.container}  browser sees "Card_container__abc123"
    <div className={styles.container}>
      <h3 className={styles.title}>{title}</h3>
      <p  className={styles.description}>{description}</p>
      {badge && <span className={styles.badge}>{badge}</span>}
    </div>
  );
}

// Default props so the card looks good even without data passed in
Card.defaultProps = {
  title:       "CSS Modules Card",
  description: "Open DevTools and inspect this element — you'll see the class name is hashed to something like Card_container__xyz to avoid conflicts with other CSS.",
  badge:       "🔍 Inspect Me!",
};

export default Card;
