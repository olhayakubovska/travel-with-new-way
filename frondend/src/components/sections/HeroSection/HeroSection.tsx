// 'use client'

// import { motion } from 'framer-motion'
// import Image from 'next/image'
// import styles from './HeroSection.module.scss'

// export function HeroSection() {
//   return (
//     <section className={styles.hero}>
//       <div className={styles.background}>
//         <Image
//           src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1920&h=1080&fit=crop"
//           alt="Hot air balloons"
//           fill
//           className={styles.image}
//           priority
//         />
//         <div className={styles.overlay} />
//       </div>

//       <div className={styles.content}>
//         <motion.div
//           initial={{ opacity: 0, y: 30 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.8 }}
//           className={styles['text-wrapper']}
//         >
//           <p>Авторські тури</p>
//           <h1>NEW WAY TRAVEL</h1>
//           <p className={styles.subtitle}>
//             Твій найкращий помічник у пошуках вражень!
//           </p>
//         </motion.div>
//       </div>
//     </section>
//   )
// }
