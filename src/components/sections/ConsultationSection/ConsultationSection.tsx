// 'use client'

// import { motion } from 'framer-motion'
// import Image from 'next/image'
// import { Button } from './ui/button'
// import styles from './ConsultationSection.module.scss'

// export function ConsultationSection() {
//   return (
//     <section className={styles.section}>
//       <div className={styles.bgWrapper}>
//         <Image
//           src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1920&h=600&fit=crop"
//           alt="Mountains"
//           fill
//           className={styles.bgImage}
//         />
//         <div className={styles.overlay} />
//       </div>

//       <div className={styles.content}>
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.6 }}
//           className={styles.inner}
//         >
//           <h2 className={styles.title}>Не знаєш що вибрати?</h2>
//           <p className={styles.text}>
//             Спитай пораду у професіоналів! Ми з задоволенням допоможемо тобі обрати потрібну подорож, виходячи з твоїх особистих побажань.
//           </p>
//           <Button size="lg" className={styles.button}>
//             Зв'язатися з нами
//           </Button>
//         </motion.div>
//       </div>
//     </section>
//   )
// }
