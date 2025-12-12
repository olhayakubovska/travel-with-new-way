"use client";

import { motion } from "framer-motion";
import { MapPin, Calendar, Users, ArrowRight } from "lucide-react";
import styles from "./FeaturedTours.module.scss";
import Link from "next/link";
import { Button } from "../components/Button/Button";

const tours = [
  {
    id: "1",
    title: "АФРИКА: МОЗАМБІК, ЕСВАТІНІ, ЗАМБІЯ, ЗІМБАБВЕ, БОТСВАНА",
    subtitle: "Дика природа, Спекотні країни",
    description: "Ми вирушаємо знайомитися з неймовірною Африкою...",
    image:
      "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=800&h=600&fit=crop",
    location: "Африка, Ботсван, Есватіні, Замбія...",
    duration: "11 Днів",
    groupSize: "12 осіб",
    price: "3300€",
    month: "Гру - Кві - Лис - Січ",
  },
  // остальные…
];

export function FeaturedTours() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>Найближчі тури</h2>

          <Link href="/tours">
            <Button variant="secondary" className={styles.calendarBtn}>
              Календар турів <ArrowRight className={styles.icon} />
            </Button>
          </Link>
        </div>

        <div className={styles.grid}>
          {tours.map((tour, index) => (
            <motion.div
              key={tour.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Link href={`/tours/${tour.id}`}>
                <div className={styles.card}>
                  <div className={styles.imageWrapper}>
                    <img
                      src={tour.image}
                      alt={tour.title}
                      className={styles.image}
                    />
                  </div>

                  <div className={styles.content}>
                    <h3 className={styles.cardTitle}>{tour.title}</h3>
                    <p className={styles.subtitle}>{tour.subtitle}</p>
                    <p className={styles.description}>{tour.description}</p>

                    <div className={styles.info}>
                      <div className={styles.infoRow}>
                        <MapPin className={styles.infoIcon} />
                        <span>{tour.location}</span>
                      </div>

                      <div className={styles.infoRow}>
                        <Calendar className={styles.infoIcon} />
                        <span>{tour.month}</span>
                      </div>

                      <div className={styles.infoRow}>
                        <Users className={styles.infoIcon} />
                        <span>{tour.groupSize}</span>
                      </div>
                    </div>

                    <div className={styles.footer}>
                      <div>
                        <div className={styles.duration}>{tour.duration}</div>
                        <div className={styles.price}>{tour.price}</div>
                      </div>

                      <Button className={styles.detailsBtn}>Деталі</Button>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
