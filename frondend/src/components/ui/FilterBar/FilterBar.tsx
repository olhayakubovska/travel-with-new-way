
import { useEffect, useState } from 'react';
import styles from './FilterBar.module.scss';
import { Select } from '@radix-ui/react-select';
import { SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/Select/Select';
import { Button } from '../components/Button/Button';
import { Input } from '../components/Input/Input';

export interface FilterState {
  search: string;
  destination: string;
  category: string;
  month: string;
}

interface FilterBarProps {
  onFilterChange: (filters: FilterState) => void;
}

export function FilterBar({ onFilterChange }: FilterBarProps) {
  const [filters, setFilters] = useState<FilterState>({
    search: '',
    destination: '',
    category: '',
    month: '',
  });

  useEffect(() => {
    const debounce = setTimeout(() => {
      onFilterChange(filters);
    }, 300);

    return () => clearTimeout(debounce);
  }, [filters, onFilterChange]);

  const handleReset = () => {
    const resetFilters = { search: '', destination: '', category: '', month: '' };
    setFilters(resetFilters);
    onFilterChange(resetFilters);
  };

  return (
    <div className={styles.filterBar}>
      <div className={styles.searchWrapper}>
        {/* <SearchBar className={styles.searchIcon} /> */}
        <Input
          type="text"
          placeholder="Пошук турів..."
          value={filters.search}
          onChange={(e) => setFilters({ ...filters, search: e.target.value })}
          className={styles.input}
        />
      </div>

      <div className={styles.selectGrid}>
        <Select
          value={filters.destination}
          onValueChange={(value) => setFilters({ ...filters, destination: value })}
        >
          <SelectTrigger className={styles.selectTrigger}>
            <SelectValue placeholder="Напрямок" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Всі напрямки</SelectItem>
            <SelectItem value="africa">Африка</SelectItem>
            <SelectItem value="asia">Азія</SelectItem>
            <SelectItem value="europe">Європа</SelectItem>
          </SelectContent>
        </Select>

        <Select
          value={filters.category}
          onValueChange={(value) => setFilters({ ...filters, category: value })}
        >
          <SelectTrigger className={styles.selectTrigger}>
            <SelectValue placeholder="Категорія" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Всі категорії</SelectItem>
            <SelectItem value="adventure">Пригодницькі</SelectItem>
            <SelectItem value="cultural">Культурні</SelectItem>
            <SelectItem value="beach">Пляжні</SelectItem>
          </SelectContent>
        </Select>

        <Select
          value={filters.month}
          onValueChange={(value) => setFilters({ ...filters, month: value })}
        >
          <SelectTrigger className={styles.selectTrigger}>
            <SelectValue placeholder="Місяць" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Всі місяці</SelectItem>
            <SelectItem value="jan">Січень</SelectItem>
            <SelectItem value="feb">Лютий</SelectItem>
            <SelectItem value="mar">Березень</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Button variant="secondary" onClick={handleReset} className={styles.resetBtn}>
        Скинути фільтри
      </Button>
    </div>
  );
}
