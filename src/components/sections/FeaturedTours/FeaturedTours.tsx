// 'use client'

// import Link from 'next/link'
// import Image from 'next/image'
// import { motion } from 'framer-motion'
// import { MapPin, Calendar, Users, ArrowRight } from 'lucide-react'
// import { Button } from './ui/button'
// import styles from './FeaturedTours.module.scss'

// const tours = [
//   {
//     id: '1',
//     title: 'АФРИКА: МОЗАМБІК, ЕСВАТІНІ, ЗАМБІЯ, ЗІМБАБВЕ, БОТСВАНА',
//     subtitle: 'Дика природа, Спекотні країни',
//     description: 'Ми вирушаємо знайомитися з неймовірною Африкою - це буде великий тур континентом, під час якого ми відвідаємо цілих 5 країн!',
//     image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?w=800&h=600&fit=crop',
//     location: 'Африка, Ботсван, Есватіні, Замбія, Зімбабве, Мозамбік',
//     duration: '11 Днів',
//     groupSize: '12 осіб',
//     price: '3300€',
//     month: 'Гру - Кві - Лис - Січ',
//   },
//   // ... другие туры
// ]

// export function FeaturedTours() {
//   return (
//     <section className={styles.featuredTours}>
//       <div className={styles.container}>
//         <div className={styles.header}>
//           <h2>Найближчі тури</h2>
//           <Link href="/tours">
//             <Button className={styles.calendarButton}>
//               Календар турів <ArrowRight className="h-4 w-4" />
//             </Button>
//           </Link>
//         </div>

//         <div className={styles.grid}>
//           {tours.map((tour, index) => (
//             <motion.div
//               key={tour.id}
//               initial={{ opacity: 0, y: 20 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true }}
//               transition={{ duration: 0.5, delay: index * 0.1 }}
//             >
//               <Link href={`/tours/${tour.id}`}>
//                 <div className={styles.tourCard}>
//                   <div className={styles.imageWrapper}>
//                     <Image src={tour.image} alt={tour.title} fill />
//                   </div>
//                   <div className={styles.content}>
//                     <h3>{tour.title}</h3>
//                     <p className="subtitle">{tour.subtitle}</p>
//                     <p className="description">{tour.description}</p>

//                     <div className="details">
//                       <div className="row">
//                         <MapPin />
//                         <span>{tour.location}</span>
//                       </div>
//                       <div className="row">
//                         <Calendar />
//                         <span>{tour.month}</span>
//                       </div>
//                       <div className="row">
//                         <Users />
//                         <span>{tour.groupSize}</span>
//                       </div>
//                     </div>

//                     <div className="bottom">
//                       <div>
//                         <div className="duration">{tour.duration}</div>
//                         <div className="price">{tour.price}</div>
//                       </div>
//                       <Button className="detailsButton">Деталі</Button>
//                     </div>
//                   </div>
//                 </div>
//               </Link>
//             </motion.div>
//           ))}
//         </div>
//       </div>
//     </section>
//   )
// }
