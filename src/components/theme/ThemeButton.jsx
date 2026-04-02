// ── Exercise 2: CSS Modules + useState — Dynamic Class Switching ─────
//
// KEY CONCEPT:
//   We always apply styles.base (shared styles).
//   Then we CONDITIONALLY add either styles.light OR styles.dark
//   using a template literal:
//
//     className={`${styles.base} ${isDark ? styles.dark : styles.light}`}
//
//   This is the standard React pattern for toggling CSS Module classes.

import { useState } from "react";
import styles from "./ThemeButton.module.css";

function ThemeButton() {
  // Step 2: useState tracks which theme is active
  const [isDark, setIsDark] = useState(false);

  // Step 3: Build the class string dynamically
  // styles.base is ALWAYS included
  // styles.dark or styles.light is added based on state
  const buttonClass = `${styles.base} ${isDark ? styles.dark : styles.light}`;
  const panelClass  = `${styles.previewPanel} ${isDark ? styles.previewDark : styles.previewLight}`;

  return (
    <div>
      {/* The button itself */}
      <button
        className={buttonClass}
        onClick={() => setIsDark(!isDark)}
      >
        <span>{isDark ? "🌙" : "☀️"}</span>
        <span>{isDark ? "Switch to Light" : "Switch to Dark"}</span>
      </button>

      {/* Live preview panel — also switches class based on same state */}
      <div className={panelClass}>
        <p className={styles.previewTitle}>
          {isDark ? "🌙 Dark Mode Active" : "☀️ Light Mode Active"}
        </p>
        <p className={styles.previewText}>
          Current className on button:{" "}
          <code>
            {isDark ? "ThemeButton_base__xx + ThemeButton_dark__xx"
                    : "ThemeButton_base__xx + ThemeButton_light__xx"}
          </code>
        </p>
      </div>
    </div>
  );
}

export default ThemeButton;
