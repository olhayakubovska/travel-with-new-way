// import { useState } from 'react';
// import { motion, AnimatePresence } from 'framer-motion';
// import { XIcon } from 'lucide-react';
// import { Button } from '@/components/ui/button';
// import styles from './MediaGallery.module.scss';

// interface MediaGalleryProps {
//   images: Array<{
//     url: string;
//     alt: string;
//   }>;
// }

// export function MediaGallery({ images }: MediaGalleryProps) {
//   const [selectedImage, setSelectedImage] = useState<number | null>(null);

//   return (
//     <>
//       <div className={styles.grid}>
//         {images.map((image, index) => (
//           <motion.button
//             key={index}
//             onClick={() => setSelectedImage(index)}
//             whileHover={{ scale: 1.05 }}
//             transition={{ duration: 0.2 }}
//             className={styles.gridItem}
//           >
//             <img
//               src={image.url}
//               alt={image.alt}
//               className={styles.image}
//               loading="lazy"
//             />
//           </motion.button>
//         ))}
//       </div>

//       <AnimatePresence>
//         {selectedImage !== null && (
//           <motion.div
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             className={styles.modalBackdrop}
//             onClick={() => setSelectedImage(null)}
//           >
//             <Button
//               variant="ghost"
//               size="icon"
//               className={styles.closeButton}
//               onClick={() => setSelectedImage(null)}
//               aria-label="Close"
//             >
//               <XIcon className="h-8 w-8" />
//             </Button>
//             <motion.img
//               initial={{ scale: 0.9 }}
//               animate={{ scale: 1 }}
//               exit={{ scale: 0.9 }}
//               src={images[selectedImage].url}
//               alt={images[selectedImage].alt}
//               className={styles.modalImage}
//               onClick={(e) => e.stopPropagation()}
//             />
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </>
//   );
// }
