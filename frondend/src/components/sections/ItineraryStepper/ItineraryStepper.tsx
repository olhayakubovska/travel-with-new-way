// 'use client'

// import { motion } from 'framer-motion'
// import { MapPinIcon } from 'lucide-react'
// import styles from './ItineraryStepper.module.scss'

// interface ItineraryDay {
//   day: number
//   title: string
//   description: string
//   location: string
// }

// interface ItineraryStepperProps {
//   days: ItineraryDay[]
// }

// export function ItineraryStepper({ days }: ItineraryStepperProps) {
//   return (
//     <div className={styles.itinerary}>
//       <div className={styles.line} />

//       <div className={styles['day-wrapper']}>
//         {days.map((day, index) => (
//           <motion.div
//             key={day.day}
//             initial={{ opacity: 0, y: 20 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true, margin: '-100px' }}
//             transition={{ duration: 0.6, delay: index * 0.1 }}
//             className={styles['day-wrapper']}
//           >
//             <div className={styles.icon}>
//               <MapPinIcon />
//             </div>

//             <div className={styles.card}>
//               <div className={styles.header}>
//                 <span className={styles['day-badge']}>Day {day.day}</span>
//                 <span className={styles.location}>{day.location}</span>
//               </div>
//               <h3>{day.title}</h3>
//               <p>{day.description}</p>
//             </div>
//           </motion.div>
//         ))}
//       </div>
//     </div>
//   )
// }
