// import { Link } from 'react-router-dom';
// import { motion } from 'framer-motion';
// import { MapPinIcon, ClockIcon, UsersIcon } from 'lucide-react';
// import styles from './AdventureCard.module.scss';

// interface AdventureCardProps {
//   id: string;
//   image: string;
//   title: string;
//   destination: string;
//   duration: string;
//   groupSize: string;
//   price: string;
//   alt: string;
// }

// export function AdventureCard({
//   id,
//   image,
//   title,
//   destination,
//   duration,
//   groupSize,
//   price,
//   alt,
// }: AdventureCardProps) {
//   return (
//     <Link to={`/tours/${id}`}>
//       <motion.div
//         whileHover={{ scale: 1.02 }}
//         transition={{ duration: 0.2, ease: 'easeIn' }}
//         className={styles.card}
//       >
//         <div className={styles.imageWrapper}>
//           <motion.img
//             src={image}
//             alt={alt}
//             className={styles.image}
//             loading="lazy"
//           />

//           <div className={styles.price}>{price}</div>
//         </div>

//         <div className={styles.content}>
//           <h3 className={styles.title}>{title}</h3>

//           <div className={styles.row}>
//             <MapPinIcon className={styles.icon} />
//             <span>{destination}</span>
//           </div>

//           <div className={styles.bottom}>
//             <div className={styles.row}>
//               <ClockIcon className={styles.icon} />
//               <span>{duration}</span>
//             </div>

//             <div className={styles.row}>
//               <UsersIcon className={styles.icon} />
//               <span>{groupSize}</span>
//             </div>
//           </div>
//         </div>
//       </motion.div>
//     </Link>
//   );
// }
