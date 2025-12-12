// 'use client'

// import { motion, AnimatePresence } from 'framer-motion'
// import { XIcon } from 'lucide-react'
// import { Button } from '@/components/ui/button'
// import { Input } from '@/components/ui/input'
// import { Textarea } from '@/components/ui/textarea'
// import styles from './DrawerForm.module.scss'

// interface DrawerFormProps {
//   isOpen: boolean
//   onClose: () => void
//   title: string
//   type: 'consultation' | 'booking'
// }

// export function DrawerForm({ isOpen, onClose, title, type }: DrawerFormProps) {
//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault()
//     onClose()
//   }

//   return (
//     <AnimatePresence>
//       {isOpen && (
//         <>
//           <motion.div
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             className={styles.drawerBackdrop}
//             onClick={onClose}
//           />
//           <motion.div
//             initial={{ x: '100%' }}
//             animate={{ x: 0 }}
//             exit={{ x: '100%' }}
//             transition={{ duration: 0.4, ease: 'easeOut' }}
//             className={styles.drawerContainer}
//           >
//             <div className={styles.header}>
//               <h2 className={styles.title}>{title}</h2>
//               <Button
//                 variant="ghost"
//                 size="icon"
//                 onClick={onClose}
//                 className={styles.closeButton}
//                 aria-label="Close"
//               >
//                 <XIcon className="h-8 w-8" />
//               </Button>
//             </div>

//             <form onSubmit={handleSubmit} className={styles.form}>
//               <div className={styles.formGroup}>
//                 <label htmlFor="name" className={styles.label}>Full Name</label>
//                 <Input id="name" type="text" required className={styles.input} />
//               </div>

//               <div className={styles.formGroup}>
//                 <label htmlFor="email" className={styles.label}>Email</label>
//                 <Input id="email" type="email" required className={styles.input} />
//               </div>

//               <div className={styles.formGroup}>
//                 <label htmlFor="phone" className={styles.label}>Phone Number</label>
//                 <Input id="phone" type="tel" required className={styles.input} />
//               </div>

//               {type === 'booking' && (
//                 <div className={styles.formGroup}>
//                   <label htmlFor="date" className={styles.label}>Preferred Date</label>
//                   <Input id="date" type="date" required className={styles.input} />
//                 </div>
//               )}

//               <div className={styles.formGroup}>
//                 <label htmlFor="message" className={styles.label}>Message</label>
//                 <Textarea id="message" rows={4} required className={styles.textarea} />
//               </div>

//               <Button type="submit" className={styles.submitButton}>Submit</Button>
//             </form>
//           </motion.div>
//         </>
//       )}
//     </AnimatePresence>
//   )
// }
