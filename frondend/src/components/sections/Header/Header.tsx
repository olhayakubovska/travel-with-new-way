// 'use client'

// import Link from 'next/link'
// import { MessageCircle, Facebook, Youtube, Instagram, Globe } from 'lucide-react'
// import { Button } from './ui/button'
// import {
//   DropdownMenu,
//   DropdownMenuContent,
//   DropdownMenuItem,
//   DropdownMenuTrigger,
// } from './ui/dropdown-menu'
// import { useLocaleStore } from '@/stores/localeStore'
// import styles from './Header.module.scss'

// export function Header() {
//   const { locale, setLocale } = useLocaleStore()

//   const navigation = [
//     { label: 'ГОЛОВНА', path: '/' },
//     { label: 'КАЛЕНДАР ТУРІВ', path: '/tours' },
//     { label: 'ПРО НАС', path: '/about' },
//     { label: 'БЛОГ', path: '/blog' },
//     { label: 'ФОТОЗВІТИ', path: '/photos' },
//   ]

//   return (
//     <header className={styles.header}>
//       <div className={styles.container}>
//         <Link href="/" className={styles.logo}>
//           NEW WAY
//         </Link>

//         <nav>
//           {navigation.map((item) => (
//             <Link key={item.path} href={item.path}>
//               {item.label}
//             </Link>
//           ))}
//         </nav>

//         <div className={styles.actions}>
//           <DropdownMenu>
//             <DropdownMenuTrigger asChild>
//               <button className={styles.localeBtn}>
//                 <Globe className="h-4 w-4" />
//                 {locale}
//               </button>
//             </DropdownMenuTrigger>
//             <DropdownMenuContent align="end">
//               <DropdownMenuItem onClick={() => setLocale('ua')}>Українська</DropdownMenuItem>
//               <DropdownMenuItem onClick={() => setLocale('en')}>English</DropdownMenuItem>
//               <DropdownMenuItem onClick={() => setLocale('ru')}>Русский</DropdownMenuItem>
//             </DropdownMenuContent>
//           </DropdownMenu>

//           <button className={styles.chatBtn}>
//             <MessageCircle className="h-4 w-4" />
//             Онлайн чат
//           </button>

//           <div className={styles.social}>
//             <button><Facebook /></button>
//             <button><Youtube /></button>
//             <button><Instagram /></button>
//           </div>
//         </div>
//       </div>
//     </header>
//   )
// }
