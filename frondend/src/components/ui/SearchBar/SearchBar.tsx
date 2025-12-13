// import { Button } from './ui/button';
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from './ui/select';
import { Button } from '../components/Button/Button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/Select/Select';
import styles from './SearchBar.module.scss';

export function SearchBar() {
  return (
    <div className={styles.wrapper}>
      <div className={styles.container}>
        <div className={styles.card}>
          <div className={styles.grid}>
            <Select>
              <SelectTrigger className={styles.selectTrigger}>
                <SelectValue placeholder="Категорія" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="adventure">Пригодницькі</SelectItem>
                <SelectItem value="cultural">Культурні</SelectItem>
                <SelectItem value="beach">Пляжні</SelectItem>
                <SelectItem value="mountain">Гірські</SelectItem>
              </SelectContent>
            </Select>

            <Select>
              <SelectTrigger className={styles.selectTrigger}>
                <SelectValue placeholder="Напрямок" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="africa">Африка</SelectItem>
                <SelectItem value="asia">Азія</SelectItem>
                <SelectItem value="europe">Європа</SelectItem>
                <SelectItem value="america">Америка</SelectItem>
              </SelectContent>
            </Select>

            <Select>
              <SelectTrigger className={styles.selectTrigger}>
                <SelectValue placeholder="Місяць" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="jan">Січень</SelectItem>
                <SelectItem value="feb">Лютий</SelectItem>
                <SelectItem value="mar">Березень</SelectItem>
                <SelectItem value="apr">Квітень</SelectItem>
                <SelectItem value="may">Травень</SelectItem>
                <SelectItem value="jun">Червень</SelectItem>
              </SelectContent>
            </Select>

            <Button className={styles.button}>
              Шукати тур
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
