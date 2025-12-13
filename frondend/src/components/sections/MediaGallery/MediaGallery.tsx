// 'use client'

// import { useState } from 'react'
// import { motion, AnimatePresence } from 'framer-motion'
// import Image from 'next/image'
// import { XIcon } from 'lucide-react'
// import { Button } from '@/components/ui/button'
// import styles from './MediaGallery.module.scss'

// interface MediaGalleryProps {
//   images: Array<{
//     url: string
//     alt: string
//   }>
// }

// export function MediaGallery({ images }: MediaGalleryProps) {
//   const [selectedImage, setSelectedImage] = useState<number | null>(null)

//   return (
//     <>
//       <div className={styles.gallery}>
//         {images.map((image, index) => (
//           <motion.button
//             key={index}
//             onClick={() => setSelectedImage(index)}
//             className={styles.thumb}
//             whileHover={{ scale: 1.05 }}
//             transition={{ duration: 0.2 }}
//           >
//             <Image src={image.url} alt={image.alt} fill />
//           </motion.button>
//         ))}
//       </div>

//       <AnimatePresence>
//         {selectedImage !== null && (
//           <motion.div
//             className={styles.modal}
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             onClick={() => setSelectedImage(null)}
//           >
//             <Button
//               variant="ghost"
//               size="icon"
//               className={styles['close-btn']}
//               onClick={() => setSelectedImage(null)}
//               aria-label="Close"
//             >
//               <XIcon className="h-8 w-8" />
//             </Button>

//             <motion.div
//               className={styles['image-wrapper']}
//               initial={{ scale: 0.9 }}
//               animate={{ scale: 1 }}
//               exit={{ scale: 0.9 }}
//               onClick={(e) => e.stopPropagation()}
//             >
//               <Image
//                 src={images[selectedImage].url}
//                 alt={images[selectedImage].alt}
//                 width={1200}
//                 height={800}
//               />
//             </motion.div>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </>
//   )
// }
