// import { useState, useEffect } from 'react';
// import { motion, AnimatePresence } from 'framer-motion';
// import { Button } from '@/components/ui/button';
// import { ChevronLeftIcon, ChevronRightIcon, PauseIcon, PlayIcon } from 'lucide-react';
// import styles from './HeroSlider.module.scss';

// interface Slide {
//   id: string;
//   image: string;
//   title: string;
//   location: string;
//   alt: string;
// }

// interface HeroSliderProps {
//   slides: Slide[];
// }

// export function HeroSlider({ slides }: HeroSliderProps) {
//   const [currentIndex, setCurrentIndex] = useState(0);
//   const [isPlaying, setIsPlaying] = useState(true);

//   useEffect(() => {
//     if (!isPlaying) return;
//     const interval = setInterval(() => {
//       setCurrentIndex((prev) => (prev + 1) % slides.length);
//     }, 6000);
//     return () => clearInterval(interval);
//   }, [isPlaying, slides.length]);

//   const goToSlide = (index: number) => setCurrentIndex(index);
//   const goToPrevious = () => setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);
//   const goToNext = () => setCurrentIndex((prev) => (prev + 1) % slides.length);

//   return (
//     <div className={styles.slider}>
//       <AnimatePresence mode="wait">
//         <motion.div
//           key={currentIndex}
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           exit={{ opacity: 0 }}
//           transition={{ duration: 0.6, ease: 'easeInOut' }}
//           className={styles.slide}
//         >
//           <img
//             src={slides[currentIndex].image}
//             alt={slides[currentIndex].alt}
//             className={styles.image}
//             loading="lazy"
//           />
//           <div className={styles.overlay} />
//         </motion.div>
//       </AnimatePresence>

//       <div className={styles.content}>
//         <motion.h2
//           key={`title-${currentIndex}`}
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ delay: 0.3, duration: 0.6 }}
//           className={styles.title}
//         >
//           {slides[currentIndex].title}
//         </motion.h2>
//         <motion.p
//           key={`location-${currentIndex}`}
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ delay: 0.4, duration: 0.6 }}
//           className={styles.location}
//         >
//           {slides[currentIndex].location}
//         </motion.p>
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ delay: 0.5, duration: 0.6 }}
//         >
//           <Button className={styles.bookButton}>Book this tour</Button>
//         </motion.div>
//       </div>

//       <div className={styles.dots}>
//         {slides.map((_, index) => (
//           <button
//             key={index}
//             onClick={() => goToSlide(index)}
//             className={index === currentIndex ? styles.activeDot : styles.dot}
//             aria-label={`Go to slide ${index + 1}`}
//           />
//         ))}
//       </div>

//       <div className={styles.controls}>
//         <Button variant="ghost" size="icon" onClick={goToPrevious} aria-label="Previous slide">
//           <ChevronLeftIcon />
//         </Button>
//         <Button variant="ghost" size="icon" onClick={() => setIsPlaying(!isPlaying)} aria-label={isPlaying ? 'Pause' : 'Play'}>
//           {isPlaying ? <PauseIcon /> : <PlayIcon />}
//         </Button>
//         <Button variant="ghost" size="icon" onClick={goToNext} aria-label="Next slide">
//           <ChevronRightIcon />
//         </Button>
//       </div>
//     </div>
//   );
// }
