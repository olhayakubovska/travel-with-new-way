// import { MenuIcon, SearchIcon, UserIcon, MoonIcon, SunIcon, GlobeIcon } from 'lucide-react';
// import { Button } from '@/components/ui/button';
// import {
//   DropdownMenu,
//   DropdownMenuContent,
//   DropdownMenuItem,
//   DropdownMenuTrigger,
// } from '@/components/ui/dropdown-menu';
// import { useThemeStore } from '../stores/themeStore';
// import { useLocaleStore } from '../stores/localeStore';
// import styles from './TopBar.module.scss';

// interface TopBarProps {
//   onMenuToggle: () => void;
// }

// export function TopBar({ onMenuToggle }: TopBarProps) {
//   const { theme, toggleTheme } = useThemeStore();
//   const { locale, setLocale } = useLocaleStore();

//   return (
//     <header className={styles.topBar}>
//       <div className={styles.container}>
//         <div className={styles.left}>
//           <Button
//             variant="ghost"
//             size="icon"
//             className={styles.menuButton}
//             onClick={onMenuToggle}
//             aria-label="Toggle menu"
//           >
//             <MenuIcon className={styles.icon} />
//           </Button>
//           <h1 className={styles.logo}>new way travel</h1>
//         </div>

//         <div className={styles.right}>
//           <Button variant="ghost" size="icon" className={styles.iconButton} aria-label="Search">
//             <SearchIcon className={styles.icon} />
//           </Button>

//           <DropdownMenu>
//             <DropdownMenuTrigger asChild>
//               <Button variant="ghost" size="icon" className={styles.iconButton} aria-label="Select language">
//                 <GlobeIcon className={styles.icon} />
//               </Button>
//             </DropdownMenuTrigger>
//             <DropdownMenuContent align="end" className={styles.dropdown}>
//               <DropdownMenuItem
//                 onClick={() => setLocale('en')}
//                 className={locale === 'en' ? styles.activeItem : styles.dropdownItem}
//               >
//                 English
//               </DropdownMenuItem>
//               <DropdownMenuItem
//                 onClick={() => setLocale('ua')}
//                 className={locale === 'ua' ? styles.activeItem : styles.dropdownItem}
//               >
//                 Українська
//               </DropdownMenuItem>
//               <DropdownMenuItem
//                 onClick={() => setLocale('ru')}
//                 className={locale === 'ru' ? styles.activeItem : styles.dropdownItem}
//               >
//                 Русский
//               </DropdownMenuItem>
//             </DropdownMenuContent>
//           </DropdownMenu>

//           <Button
//             variant="ghost"
//             size="icon"
//             onClick={toggleTheme}
//             className={styles.iconButton}
//             aria-label="Toggle theme"
//           >
//             {theme === 'dark' ? <SunIcon className={styles.icon} /> : <MoonIcon className={styles.icon} />}
//           </Button>

//           <DropdownMenu>
//             <DropdownMenuTrigger asChild>
//               <Button variant="ghost" size="icon" className={styles.iconButton} aria-label="User menu">
//                 <UserIcon className={styles.icon} />
//               </Button>
//             </DropdownMenuTrigger>
//             <DropdownMenuContent align="end" className={styles.dropdown}>
//               <DropdownMenuItem className={styles.dropdownItem}>Profile</DropdownMenuItem>
//               <DropdownMenuItem className={styles.dropdownItem}>Settings</DropdownMenuItem>
//               <DropdownMenuItem className={styles.dropdownItem}>Logout</DropdownMenuItem>
//             </DropdownMenuContent>
//           </DropdownMenu>
//         </div>
//       </div>
//     </header>
//   );
// }
