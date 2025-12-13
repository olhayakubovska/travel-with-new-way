// 'use client'

// import { useState, useEffect } from 'react'
// import { Search } from 'lucide-react'
// import { Input } from './ui/input'
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from './ui/select'
// import { Button } from './ui/button'
// import styles from './FilterBar.module.scss'

// interface FilterBarProps {
//   onFilterChange: (filters: FilterState) => void
// }

// export interface FilterState {
//   search: string
//   destination: string
//   category: string
//   month: string
// }

// export function FilterBar({ onFilterChange }: FilterBarProps) {
//   const [filters, setFilters] = useState<FilterState>({
//     search: '',
//     destination: '',
//     category: '',
//     month: '',
//   })

//   useEffect(() => {
//     const debounce = setTimeout(() => {
//       onFilterChange(filters)
//     }, 300)

//     return () => clearTimeout(debounce)
//   }, [filters, onFilterChange])

//   const handleReset = () => {
//     const resetFilters = {
//       search: '',
//       destination: '',
//       category: '',
//       month: '',
//     }
//     setFilters(resetFilters)
//     onFilterChange(resetFilters)
//   }

//   return (
//     <div className={styles.filterBar}>
//       <div className={styles.searchWrapper}>
//         <Search />
//         <Input
//           type="text"
//           placeholder="Пошук турів..."
//           value={filters.search}
//           onChange={(e) => setFilters({ ...filters, search: e.target.value })}
//         />
//       </div>

//       <div className={styles.filters}>
//         <Select
//           value={filters.destination}
//           onValueChange={(value) =>
//             setFilters({ ...filters, destination: value })
//           }
//         >
//           <SelectTrigger className={styles.selectTrigger}>
//             <SelectValue placeholder="Напрямок" />
//           </SelectTrigger>
//           <SelectContent>
//             <SelectItem value="all">Всі напрямки</SelectItem>
//             <SelectItem value="africa">Африка</SelectItem>
//             <SelectItem value="asia">Азія</SelectItem>
//             <SelectItem value="europe">Європа</SelectItem>
//           </SelectContent>
//         </Select>

//         <Select
//           value={filters.category}
//           onValueChange={(value) => setFilters({ ...filters, category: value })}
//         >
//           <SelectTrigger className={styles.selectTrigger}>
//             <SelectValue placeholder="Категорія" />
//           </SelectTrigger>
//           <SelectContent>
//             <SelectItem value="all">Всі категорії</SelectItem>
//             <SelectItem value="adventure">Пригодницькі</SelectItem>
//             <SelectItem value="cultural">Культурні</SelectItem>
//             <SelectItem value="beach">Пляжні</SelectItem>
//           </SelectContent>
//         </Select>

//         <Select
//           value={filters.month}
//           onValueChange={(value) => setFilters({ ...filters, month: value })}
//         >
//           <SelectTrigger className={styles.selectTrigger}>
//             <SelectValue placeholder="Місяць" />
//           </SelectTrigger>
//           <SelectContent>
//             <SelectItem value="all">Всі місяці</SelectItem>
//             <SelectItem value="jan">Січень</SelectItem>
//             <SelectItem value="feb">Лютий</SelectItem>
//             <SelectItem value="mar">Березень</SelectItem>
//           </SelectContent>
//         </Select>
//       </div>

//       <Button onClick={handleReset} className={styles.resetButton}>
//         Скинути фільтри
//       </Button>
//     </div>
//   )
// }
