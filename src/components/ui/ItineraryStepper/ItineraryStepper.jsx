// import { motion, useScroll, useTransform } from 'framer-motion';
// import { useRef } from 'react';
// import { MapPinIcon } from 'lucide-react';
// import styles from './ItineraryStepper.module.scss';

// interface ItineraryDay {
//   day: number;
//   title: string;
//   description: string;
//   location: string;
// }

// interface ItineraryStepperProps {
//   days: ItineraryDay[];
// }

// export function ItineraryStepper({ days }: ItineraryStepperProps) {
//   const containerRef = useRef<HTMLDivElement>(null);
//   const { scrollYProgress } = useScroll({
//     target: containerRef,
//     offset: ['start end', 'end start'],
//   });

//   const pathLength = useTransform(scrollYProgress, [0, 1], [0, 1]);

//   return (
//     <div ref={containerRef} className={styles.container}>
//       <div className={styles.verticalLine} />

//       <svg className={styles.svgLine} viewBox="0 0 2 100" preserveAspectRatio="none">
//         <motion.line
//           x1="1"
//           y1="0"
//           x2="1"
//           y2="100"
//           stroke="hsl(186, 58%, 38%)"
//           strokeWidth="2"
//           style={{ pathLength }}
//         />
//       </svg>

//       <div className={styles.days}>
//         {days.map((day, index) => (
//           <motion.div
//             key={day.day}
//             initial={{ opacity: 0, y: 20 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true, margin: '-100px' }}
//             transition={{ duration: 0.6, delay: index * 0.1 }}
//             className={styles.dayItem}
//           >
//             <div className={styles.icon}>
//               <MapPinIcon className={styles.iconSvg} />
//             </div>

//             <div className={styles.card}>
//               <div className={styles.cardHeader}>
//                 <span className={styles.dayBadge}>Day {day.day}</span>
//                 <span className={styles.location}>{day.location}</span>
//               </div>
//               <h3 className={styles.title}>{day.title}</h3>
//               <p className={styles.description}>{day.description}</p>
//             </div>
//           </motion.div>
//         ))}
//       </div>
//     </div>
//   );
// }
