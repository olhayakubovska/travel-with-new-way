'use client'

import { useEffect, useState } from "react"
import { motion } from "framer-motion";
import { FilterBar } from "@/src/components/ui/FilterBar/FilterBar";
import { TourCard } from "@/src/components/ui/TourCard/TourCard";
import { Footer } from "@/src/components/ui/Footer/Footer";
import styles from './AllToursPage.module.scss'

const allTours = [
  {
    id: '1',
    image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?w=800&h=600&fit=crop',
    title: 'АФРИКА: МОЗАМБІК, ЕСВАТІНІ, ЗАМБІЯ, ЗІМБАБВЕ, БОТСВАНА',
    destination: 'Африка',
    duration: '11 днів',
    groupSize: '12 осіб',
    price: '3300€',
    alt: 'Africa tour',
    category: 'adventure',
    month: 'jan',
  },
  {
    id: '2',
    image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&h=600&fit=crop',
    title: 'СОКОТРА',
    destination: 'Ємен',
    duration: '8 днів',
    groupSize: '16 осіб',
    price: '1690€',
    alt: 'Socotra tour',
    category: 'adventure',
    month: 'jan',
  },
  {
    id: '3',
    image: 'https://images.unsplash.com/photo-1451337516015-6b6e9a44a8a3?w=800&h=600&fit=crop',
    title: 'ОМАН',
    destination: 'Оман',
    duration: '8 днів',
    groupSize: '12 осіб',
    price: '1790€',
    alt: 'Oman tour',
    category: 'cultural',
    month: 'feb',
  },
]


export default function AllToursPage() {
  const [filteredTours, setFilteredTours] = useState(allTours)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  const handleFilterChange = (filters) => {
    let filtered = allTours

    if (filters.search) {
      filtered = filtered.filter(
        (tour) =>
          tour.title.toLowerCase().includes(filters.search.toLowerCase()) ||
          tour.destination.toLowerCase().includes(filters.search.toLowerCase())
      )
    }

    if (filters.destination && filters.destination !== 'all') {
      filtered = filtered.filter((tour) =>
        tour.destination.toLowerCase().includes(filters.destination.toLowerCase())
      )
    }

    if (filters.category && filters.category !== 'all') {
      filtered = filtered.filter((tour) => tour.category === filters.category)
    }

    if (filters.month && filters.month !== 'all') {
      filtered = filtered.filter((tour) => tour.month === filters.month)
    }

    setFilteredTours(filtered)
  }

  return (
    <>
      <div className={styles.page}>
        <div className={styles.container}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className={styles.header}
          >
            <h1 className={styles.title}>Календар турів</h1>
            <p className={styles.subtitle}>Оберіть свою наступну пригоду</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className={styles.filterBarWrapper}
          >
            <FilterBar onFilterChange={handleFilterChange} />
          </motion.div>

          {filteredTours.length > 0 ? (
            <div className={styles.grid}>
              {filteredTours.map((tour, index) => (
                <motion.div
                  key={tour.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.05 }}
                >
                  <TourCard {...tour} />
                </motion.div>
              ))}
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className={styles.empty}
            >
              <p>Турів не знайдено</p>
              <p>Спробуйте змінити параметри пошуку</p>
            </motion.div>
          )}
        </div>
      </div>
      <Footer />
    </>
  )
}
