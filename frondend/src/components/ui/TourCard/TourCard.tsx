'use client'

import Link from "next/link";
import { motion } from "framer-motion";
import styles from './TourCard.module.scss'
import { Button } from "../components/Button/Button";
import { Users } from "@/src/collections/Users";
import { MapPin, Clock} from 'lucide-react'; // <-- импорт иконки
import { Users as UsersIcon } from 'lucide-react';


interface TourCardProps {
  id: string;
  image: string;
  title: string;
  destination: string;
  duration: string;
  groupSize: string;
  price: string;
  alt: string;
}

export function TourCard({
  id,
  image,
  title,
  destination,
  duration,
  groupSize,
  price,
  alt,
}: TourCardProps) {
  return (
    <Link href={`/tours/${id}`}>
      <motion.div
        whileHover={{ scale: 1.02 }}
        transition={{ duration: 0.2 }}
        className={styles.card}
      >
        <div className={styles.imageWrapper}>
          <motion.img
            src={image}
            alt={alt}
            className={styles.image}
            loading="lazy"
          />
        </div>

        <div className={styles.content}>
          <h3 className={styles.title}>{title}</h3>

          <div className={styles.info}>
            <div className={styles.infoItem}>
              <MapPin className={styles.icon} />
              <span>{destination}</span>
            </div>
            <div className={styles.infoItem}>
              <Clock className={styles.icon} />
              <span>{duration}</span>
            </div>
            <div className={styles.infoItem}>
              {/* <Users className={styles.icon} /> */}
              <span>{groupSize}</span>
            </div>
          </div>

          <div className={styles.footer}>
            <div className={styles.price}>{price}</div>
            <Button className={styles.button}>Деталі</Button>
          </div>
        </div>
      </motion.div>
    </Link>
  );
}
