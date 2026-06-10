"use client";

import { useState, useEffect } from "react";
import styles from "./Topbar.module.css";

export function Topbar() {
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    // Check initial theme from document element
    if (document.documentElement.getAttribute("data-theme") === "dark") {
      setTheme("dark");
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    document.documentElement.setAttribute("data-theme", newTheme);
  };

  return (
    <header className={`${styles.topbar} glass`}>
      <div className={styles.searchContainer}>
        <span className={styles.searchIcon}>🔍</span>
        <input 
          type="text" 
          placeholder="Search anything (Cmd+K)..." 
          className={styles.searchInput}
        />
      </div>

      <div className={styles.actions}>
        <button className={`${styles.quickAdd} ${styles.aiBtn}`}>✨ Ask AI</button>
        <button className={styles.quickAdd}>+ Create</button>
        
        <button className={styles.iconBtn} onClick={toggleTheme} title="Toggle Theme">
          {theme === "light" ? "🌙" : "☀️"}
        </button>

        <button className={styles.iconBtn} title="Notifications">
          <div className={styles.badge}>3</div>
          🔔
        </button>

        <div className={styles.profile}>
          <div className={styles.avatar}>PM</div>
          <div className={styles.profileInfo}>
            <span className={styles.name}>Alex Carter</span>
            <span className={styles.role}>Project Manager</span>
          </div>
        </div>
      </div>
    </header>
  );
}
