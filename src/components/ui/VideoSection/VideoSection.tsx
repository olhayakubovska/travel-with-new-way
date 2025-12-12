'use client'
import { motion } from 'framer-motion';
import { Play } from 'lucide-react';
import styles from './VideoSection.module.scss';

const videos = [
  {
    id: '1',
    thumbnail: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=600&h=400&fit=crop',
    title: 'Подорож Карпатами',
  },
  {
    id: '2',
    thumbnail: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop',
    title: 'Африканське сафарі',
  },
  {
    id: '3',
    thumbnail: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=600&h=400&fit=crop',
    title: 'Гірські вершини',
  },
];

export function VideoSection() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className={styles.header}
        >
          <h2 className={styles.title}>Відео з наших мандрівок</h2>
        </motion.div>

        <div className={styles.grid}>
          {videos.map((video, index) => (
            <motion.div
              key={video.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={styles.card}
            >
              <img
                src={video.thumbnail}
                alt={video.title}
                className={styles.thumbnail}
              />
              <div className={styles.overlay} />
              <div className={styles.playWrapper}>
                <div className={styles.playButton}>
                  <Play className={styles.playIcon} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
