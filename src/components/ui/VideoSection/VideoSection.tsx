"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Play, X } from "lucide-react";
import styles from "./VideoSection.module.scss";

const videos = [
  {
    id: "1",
    thumbnail:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=600&h=400&fit=crop",
    title: "Подорож Карпатами",
    src: "",
  },
  {
    id: "2",
    thumbnail:
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop",
    title: "Африканське сафарі",
    src: "",
  },
  {
    id: "3",
    thumbnail:
      "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=600&h=400&fit=crop",
    title: "Гірські вершини",
    src: "",
  },
];

export function VideoSection() {
  const [playingId, setPlayingId] = useState<string | null>(null);

  const handleClose = () => setPlayingId(null);

  const currentVideo = videos.find((v) => v.id === playingId);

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
              onClick={() => setPlayingId(video.id)}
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

      {/* Модальное окно с видео */}
      {currentVideo && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            backgroundColor: "rgba(0,0,0,0.8)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 9999,
          }}
          onClick={handleClose}
        >
          <video
            src={currentVideo.src}
            controls
            autoPlay
            style={{
              width: "75vw",
              height: "75vh",
              maxHeight: "95vh",
              borderRadius: "8px",
            }}
            onClick={(e) => e.stopPropagation()} // чтобы клик по видео не закрывал его
          />
          <X
            size={32}
            color="white"
            style={{
              position: "absolute",
              top: 20,
              right: 20,
              cursor: "pointer",
            }}
            onClick={handleClose}
          />
        </div>
      )}
    </section>
  );
}
