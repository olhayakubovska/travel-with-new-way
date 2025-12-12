'use client'
import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import styles from './TestimonialsSection.module.scss';

const testimonials = [
  {
    id: '1',
    name: 'Olha Ilienko',
    avatar: 'https://i.pravatar.cc/150?img=1',
    rating: 5,
    date: '2 роки тому',
    text: 'Мені пощастило подорожувати Кенією і трохи, коли вже їх так і холодно, але туристи ще небагато. Це моя перша подорож до цієї країни, але вперше, що все...',
  },
  {
    id: '2',
    name: 'Елена Эльгерт',
    avatar: 'https://i.pravatar.cc/150?img=2',
    rating: 5,
    date: '2 роки тому',
    text: 'Дякую за чудову подорож та нашого капітана Ігоря! Я теплу компанію та енергійного турлідера!',
  },
  {
    id: '3',
    name: 'Julia Sychkova',
    avatar: 'https://i.pravatar.cc/150?img=3',
    rating: 5,
    date: '2 роки тому',
    text: 'Раніше всі подорожі планувала сама, але з Ісландії почала приєднатись до групи і спробувати новий формат - подорож у будинку на колесах...',
  },
];

export function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = React.useState(0);

  const nextSlide = () => setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  const prevSlide = () => setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  React.useEffect(() => {
    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className={styles.header}
        >
          <h2>Відгуки наших туристів</h2>
          <p>New Way Travel – компанія, в якій немає місця набридлим стандартам</p>
        </motion.div>

        <div className={styles.sliderWrapper}>
          <div className={styles.sliderTrack} style={{ transform: `translateX(-${currentIndex * 100}%)` }}>
            {testimonials.map((testimonial) => (
              <div key={testimonial.id} className={styles.slide}>
                <div className={styles.card}>
                  <div className={styles.userInfo}>
                    <img src={testimonial.avatar} alt={testimonial.name} />
                    <div>
                      <h4>{testimonial.name}</h4>
                      <p>{testimonial.date}</p>
                    </div>
                  </div>
                  <div className={styles.rating}>
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <Star key={i} className={styles.star} />
                    ))}
                  </div>
                  <p className={styles.text}>{testimonial.text}</p>
                  <button className={styles.readMore}>Читати далі</button>
                </div>
              </div>
            ))}
          </div>

          <button className={`${styles.navButton} ${styles.prev}`} onClick={prevSlide}>
            <span>&lt;</span>
          </button>
          <button className={`${styles.navButton} ${styles.next}`} onClick={nextSlide}>
            <span>&gt;</span>
          </button>

          <div className={styles.dots}>
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`${styles.dot} ${index === currentIndex ? styles.active : ''}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
