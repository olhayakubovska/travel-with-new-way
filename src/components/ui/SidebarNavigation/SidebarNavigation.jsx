// import { Link, useLocation } from 'react-router-dom';
// import { HomeIcon, MapIcon, BookOpenIcon, CameraIcon, InfoIcon, XIcon } from 'lucide-react';
// import { Button } from '@/components/ui/button';
// import styles from './SidebarNavigation.module.scss';

// interface SidebarNavigationProps {
//   isOpen: boolean;
//   onClose: () => void;
// }

// const navItems = [
//   { path: '/', label: 'Home', icon: HomeIcon },
//   { path: '/tours', label: 'Tours', icon: MapIcon },
//   { path: '/stories', label: 'Stories & Tips', icon: BookOpenIcon },
//   { path: '/photos', label: 'Photo Reports', icon: CameraIcon },
//   { path: '/about', label: 'About', icon: InfoIcon },
// ];

// export function SidebarNavigation({ isOpen, onClose }: SidebarNavigationProps) {
//   const location = useLocation();

//   return (
//     <>
//       {isOpen && (
//         <div
//           className={styles.overlay}
//           onClick={onClose}
//         />
//       )}

//       <aside className={`${styles.sidebar} ${isOpen ? styles.open : styles.closed}`}>
//         <div className={styles.content}>
//           <div className={styles.header}>
//             <span className={styles.menuTitle}>Menu</span>
//             <Button
//               variant="ghost"
//               size="icon"
//               onClick={onClose}
//               className={styles.closeButton}
//               aria-label="Close menu"
//             >
//               <XIcon className={styles.icon} />
//             </Button>
//           </div>

//           <nav className={styles.nav}>
//             {navItems.map((item) => {
//               const Icon = item.icon;
//               const isActive = location.pathname === item.path;

//               return (
//                 <Link
//                   key={item.path}
//                   to={item.path}
//                   onClick={onClose}
//                   className={`${styles.navItem} ${isActive ? styles.active : ''}`}
//                 >
//                   <Icon className={styles.icon} />
//                   <span>{item.label}</span>
//                 </Link>
//               );
//             })}
//           </nav>
//         </div>
//       </aside>
//     </>
//   );
// }
