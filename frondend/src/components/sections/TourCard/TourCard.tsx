// 'use client'

// import Link from 'next/link'
// import Image from 'next/image'
// import { motion } from 'framer-motion'
// import { MapPin, Clock, Users } from 'lucide-react'
// import { Button } from './ui/button'
// import styles from './TourCard.module.scss'

// interface TourCardProps {
//   id: string
//   image: string
//   title: string
//   destination: string
//   duration: string
//   groupSize: string
//   price: string
//   alt: string
// }

// export function TourCard({
//   id,
//   image,
//   title,
//   destination,
//   duration,
//   groupSize,
//   price,
//   alt,
// }: TourCardProps) {
//   return (
//     <Link href={`/tours/${id}`}>
//       <motion.div
//         whileHover={{ scale: 1.02 }}
//         transition={{ duration: 0.2 }}
//         className={styles.card}
//       >
//         <div className={styles.imageWrapper}>
//           <Image
//             src={image}
//             alt={alt}
//             fill
//             className={styles.image}
//           />
//         </div>
//         <div className={styles.content}>
//           <h3 className={styles.title}>{title}</h3>
//           <div className={styles.details}>
//             <div className={styles.detailItem}>
//               <MapPin className={styles.icon} />
//               <span>{destination}</span>
//             </div>
//             <div className={styles.detailItem}>
//               <Clock className={styles.icon} />
//               <span>{duration}</span>
//             </div>
//             <div className={styles.detailItem}>
//               <Users className={styles.icon} />
//               <span>{groupSize}</span>
//             </div>
//           </div>
//           <div className={styles.footer}>
//             <div className={styles.price}>{price}</div>
//             <Button className={styles.button}>Деталі</Button>
//           </div>
//         </div>
//       </motion.div>
//     </Link>
//   )
// }
