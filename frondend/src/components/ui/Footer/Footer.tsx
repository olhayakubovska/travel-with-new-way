'use client'
import {
  Facebook,
  Youtube,
  Instagram,
  Mail,
  Phone,
  MapPin,
  Clock,
  Link,
} from "lucide-react";
import styles from "./Footer.module.scss";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.grid}>
          {/* Logo and Description */}
          <div>
            <div className={styles.logoBlock}>
              <div className={styles.logoText}>NEW WAY</div>
              <div className={styles.logoSub}>TRAVEL</div>
            </div>
            <p className={styles.description}>
              New Way Travel — ми організовуємо групові авторські подорожі вже
              10 років! Основні напрямки: Ісландія, Норвегія та Південна
              Америка. Спеціалізується на подорожах в трейлерах (будинках на
              колесах).
            </p>
          </div>

          {/* Menu */}
          <div>
            <h3 className={styles.heading}>Меню</h3>
            <nav className={styles.nav}>
              <Link href="/" className={styles.navLink}>
                Головна
              </Link>
              <Link href="/tours" className={styles.navLink}>
                Календар турів
              </Link>
              <Link href="/about" className={styles.navLink}>
                Про нас
              </Link>
              <Link href="/photos" className={styles.navLink}>
                Фотозвіти
              </Link>
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h3 className={styles.heading}>Зворотній звязок</h3>
            <div className={styles.contact}>
              <a href="tel:+380973242992" className={styles.contactItem}>
                <Phone className={styles.icon} />
                <span>+38 097 324 29 92</span>
              </a>
              <a
                href="mailto:hello@newwaytravel.com.ua"
                className={styles.contactItem}
              >
                <Mail className={styles.icon} />
                <span>hello@newwaytravel.com.ua</span>
              </a>
              <div className={styles.contactItem}>
                <MapPin className={styles.icon} />
                <span>вул. Шота Руставелі, 39/41, Київ, Україна</span>
              </div>
              <div className={styles.contactItem}>
                <Clock className={styles.icon} />
                <span>9:00 до 18:00 ПН - ПТ</span>
              </div>
            </div>
          </div>

          {/* Social Media */}
          <div>
            <h3 className={styles.heading}>Соціальні мережі</h3>
            <div className={styles.socials}>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialLink}
              >
                <Facebook className={styles.socialIcon} />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialLink}
              >
                <Youtube className={styles.socialIcon} />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialLink}
              >
                <Instagram className={styles.socialIcon} />
              </a>
            </div>
          </div>
        </div>

        <div className={styles.copyright}>
          © {new Date().getFullYear()} New Way Travel. Всі права захищені.
        </div>
      </div>
    </footer>
  );
}
