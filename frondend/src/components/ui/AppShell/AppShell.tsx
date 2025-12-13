// import { useState } from 'react';
// import { TopBar } from './TopBar';
// import { SidebarNavigation } from './SidebarNavigation';
// import { useThemeStore } from '../stores/themeStore';
// import styles from './AppShell.module.scss';

// interface AppShellProps {
//   children: React.ReactNode;
// }

// export function AppShell({ children }: AppShellProps) {
//   const [sidebarOpen, setSidebarOpen] = useState(false);
//   const { theme } = useThemeStore();

//   return (
//     <div className={theme}>
//       <div className={styles.appShell}>
//         <TopBar onMenuToggle={() => setSidebarOpen(!sidebarOpen)} />

//         <div className={styles.layout}>
//           <SidebarNavigation
//             isOpen={sidebarOpen}
//             onClose={() => setSidebarOpen(false)}
//           />

//           <main className={styles.main}>
//             {children}
//           </main>
//         </div>
//       </div>
//     </div>
//   );
// }
