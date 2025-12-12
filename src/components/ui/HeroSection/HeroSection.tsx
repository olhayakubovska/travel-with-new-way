"use client";

import { motion } from "framer-motion";
import styles from "./HeroSection.module.scss";

export function HeroSection() {
  return (
    <section className={styles.hero}>
      <div className={styles.background}>
        <img
          src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1920&h=1080&fit=crop"
          alt="Hot air balloons"
          className={styles.image}
        />
        <div className={styles.overlay} />
      </div>

      <div className={styles.content}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className={styles.textWrapper}
        >
          <p className={styles.subtitle}>Авторські тури</p>
          <h1 className={styles.title}>NEW WAY TRAVEL</h1>
          <p className={styles.description}>
            Твій найкращий помічник у пошуках вражень!
          </p>
        </motion.div>
      </div>
    </section>
  );
}
