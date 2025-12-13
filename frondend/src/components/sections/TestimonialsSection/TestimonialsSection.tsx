// import React from 'react'
// import Image from 'next/image'
// import { Star } from 'lucide-react'
// import { motion } from 'framer-motion'
// import styles from './TestimonialsSection.module.scss'

// export function TestimonialsSection() {
//   const [currentIndex, setCurrentIndex] = React.useState(0)
//   const testimonials = [/* твои данные */]

//   const nextSlide = () => setCurrentIndex((prev) => (prev + 1) % testimonials.length)
//   const prevSlide = () => setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)

//   React.useEffect(() => {
//     const interval = setInterval(nextSlide, 5000)
//     return () => clearInterval(interval)
//   }, [])

//   return (
//     <section className={styles.testimonials}>
//       <div className={styles.container}>
//         <motion.div className={styles.heading}>
//           <h2>Відгуки наших туристів</h2>
//           <p>New Way Travel – компанія, в якій немає місця набридлим стандартам</p>
//         </motion.div>

//         <div className={styles.slider}>
//           <div
//             className={styles.slides}
//             style={{ transform: `translateX(-${currentIndex * 100}%)` }}
//           >
//             {testimonials.map((t) => (
//               <div key={t.id} className={styles.slide}>
//                 <div className={styles.card}>
//                   <div className={styles.header}>
//                     <div className={styles.avatar}>
//                       <Image src={t.avatar} alt={t.name} fill className="object-cover" />
//                     </div>
//                     <div className={styles.info}>
//                       <h4>{t.name}</h4>
//                       <p>{t.date}</p>
//                     </div>
//                   </div>
//                   <div className={styles.rating}>
//                     {Array.from({ length: t.rating }).map((_, i) => (
//                       <Star key={i} />
//                     ))}
//                   </div>
//                   <p className={styles.text}>{t.text}</p>
//                   <div className={styles.readMore}>Читати далі</div>
//                 </div>
//               </div>
//             ))}
//           </div>

//           <div className={`${styles.buttons} ${styles.prev}`} onClick={prevSlide}>‹</div>
//           <div className={`${styles.buttons} ${styles.next}`} onClick={nextSlide}>›</div>

//           <div className={styles.dots}>
//             {testimonials.map((_, i) => (
//               <button
//                 key={i}
//                 onClick={() => setCurrentIndex(i)}
//                 className={i === currentIndex ? 'active' : ''}
//               />
//             ))}
//           </div>
//         </div>
//       </div>
//     </section>
//   )
// }
