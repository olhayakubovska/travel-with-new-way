'use client'

import { useEffect, useState } from 'react'
import { Header } from '@/src/widgets/Header/Header'
import { motion } from "framer-motion";
import { Button } from '@/src/components/ui/components/Button/Button';
import { Calendar, Clock, DollarSign, Users } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/src/components/ui/components/Tabs/Tabs';
import { Footer } from '@/src/components/ui/Footer/Footer';

import styles from './TourDetailPage.module.scss'
import { useSearchParams } from 'next/navigation';

export default function TourDetailPage({ params }: { params: { tourId: string } }) {
  const [consultationOpen, setConsultationOpen] = useState(false)
  const [bookingOpen, setBookingOpen] = useState(false)
 const searchParams = useSearchParams()
  const tourId = searchParams.get('tourId') // tourId будет строкой

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [tourId])

  return (
    <>
      <Header />
      <div className={styles.page}>
        <div className={styles.banner}>
          <img src="https://images.unsplash.com/photo-1516426122078-c23e76319801?w=1920&h=1080&fit=crop" alt="tour" />
          <div className={styles.overlay} />
          <div className={styles.content}>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className={styles.title}
            >
              АФРИКА: МОЗАМБІК, ЕСВАТІНІ, ЗАМБІЯ, ЗІМБАБВЕ, БОТСВАНА
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className={styles.subtitle}
            >
              Африка
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className={styles.buttons}
            >
              <Button onClick={() => setConsultationOpen(true)}>Консультація</Button>
              <Button onClick={() => setBookingOpen(true)}>Забронювати</Button>
            </motion.div>
          </div>
        </div>

        <div className={styles.info}>
          <div className="container">
            <div className={styles.grid}>
              <div className={styles.item}>
                <Clock className="h-8 w-8 text-primary" />
                <div className="text">
                  <p>Тривалість</p>
                  <p>11 днів</p>
                </div>
              </div>
              <div className={styles.item}>
                <Users className="h-8 w-8 text-primary" />
                <div className="text">
                  <p>Група</p>
                  <p>12 осіб</p>
                </div>
              </div>
              <div className={styles.item}>
                <DollarSign className="h-8 w-8 text-primary" />
                <div className="text">
                  <p>Ціна</p>
                  <p>3300€</p>
                </div>
              </div>
              <div className={styles.item}>
                <Calendar className="h-8 w-8 text-primary" />
                <div className="text">
                  <p>Найближча дата</p>
                  <p>15 січня 2024</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.tabsWrapper}>
          <Tabs defaultValue="overview" className="w-full">
            <TabsList>
              <TabsTrigger value="overview">Огляд</TabsTrigger>
              <TabsTrigger value="itinerary">Маршрут</TabsTrigger>
              <TabsTrigger value="gallery">Галерея</TabsTrigger>
              <TabsTrigger value="inclusions">Що включено</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className={styles.tabsContent}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <p>Ми вирушаємо знайомитися з неймовірною Африкою...</p>
              </motion.div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
      <Footer />
    </>
  )
}
