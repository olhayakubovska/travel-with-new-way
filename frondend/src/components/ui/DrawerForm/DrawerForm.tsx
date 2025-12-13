// import { motion, AnimatePresence } from 'framer-motion';
// import { XIcon } from 'lucide-react';
// import { Button } from '@/components/ui/button';
// import { Input } from '@/components/ui/input';
// import { Textarea } from '@/components/ui/textarea';
// import styles from './DrawerForm.module.scss';

// interface DrawerFormProps {
//   isOpen: boolean;
//   onClose: () => void;
//   title: string;
//   type: 'consultation' | 'booking';
// }

// export function DrawerForm({ isOpen, onClose, title, type }: DrawerFormProps) {
//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault();
//     onClose();
//   };

//   return (
//     <AnimatePresence>
//       {isOpen && (
//         <>
//           <motion.div
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             className={styles.overlay}
//             onClick={onClose}
//           />

//           <motion.div
//             initial={{ x: '100%' }}
//             animate={{ x: 0 }}
//             exit={{ x: '100%' }}
//             transition={{ duration: 0.4, ease: 'easeOut' }}
//             className={styles.drawer}
//           >
//             <div className={styles.header}>
//               <h2 className={styles.title}>{title}</h2>

//               <Button
//                 variant="ghost"
//                 size="icon"
//                 onClick={onClose}
//                 className={styles.closeBtn}
//               >
//                 <XIcon className={styles.closeIcon} />
//               </Button>
//             </div>

//             <form onSubmit={handleSubmit} className={styles.form}>
//               <div className={styles.field}>
//                 <label htmlFor="name">Full Name</label>
//                 <Input id="name" type="text" required />
//               </div>

//               <div className={styles.field}>
//                 <label htmlFor="email">Email</label>
//                 <Input id="email" type="email" required />
//               </div>

//               <div className={styles.field}>
//                 <label htmlFor="phone">Phone Number</label>
//                 <Input id="phone" type="tel" required />
//               </div>

//               {type === 'booking' && (
//                 <div className={styles.field}>
//                   <label htmlFor="date">Preferred Date</label>
//                   <Input id="date" type="date" required />
//                 </div>
//               )}

//               <div className={styles.field}>
//                 <label htmlFor="message">Message</label>
//                 <Textarea id="message" rows={4} required />
//               </div>

//               <Button type="submit" className={styles.submitBtn}>
//                 Submit
//               </Button>
//             </form>
//           </motion.div>
//         </>
//       )}
//     </AnimatePresence>
//   );
// }
