// import { Link } from "react-router-dom";
// import {
//   MessageCircle,
//   Facebook,
//   Youtube,
//   Instagram,
//   Globe,
// } from "lucide-react";
// import { Button } from "./ui/button";
// import {
//   DropdownMenu,
//   DropdownMenuContent,
//   DropdownMenuItem,
//   DropdownMenuTrigger,
// } from "./ui/dropdown-menu";
// import { useLocaleStore } from "../stores/localeStore";

"use client";

import Link from "next/link";
import styles from "./Header.module.scss";

import { useLocaleStore } from "@/src/stores/LocaleStore";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@radix-ui/react-dropdown-menu";
import {
  Facebook,
  Globe,
  Instagram,
  MessageCircle,
  Youtube,
} from "lucide-react";
import { Button } from "@/src/components/ui/components/Button/Button";

export const Header = () => {
  const { locale, setLocale } = useLocaleStore();

  const navigation = [
    { label: "ГОЛОВНА", path: "/" },
    { label: "КАЛЕНДАР ТУРІВ", path: "/tours" },
    { label: "ПРО НАС", path: "/about" },
    { label: "БЛОГ", path: "/blog" },
    { label: "ФОТОЗВІТИ", path: "/photos" },
  ];

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <Link href="/" className={styles.logo}>
          NEW WAY
        </Link>

        <nav className={styles.nav}>
          {navigation.map((item) => (
            <Link key={item.path} href={item.path} className={styles.navLink}>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className={styles.actions}>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="secondary" className={styles.localeButton}>
                <Globe className={styles.icon} />
                <span className={styles.localeText}>{locale}</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => setLocale("ua")}>
                Українська
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setLocale("en")}>
                English
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setLocale("ru")}>
                Русский
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <Button variant="link" className={styles.chatButton}>
            <MessageCircle className={styles.icon} />
            <span className={styles.chatText}>Онлайн чат</span>
          </Button>

          <div className={styles.socials}>
            <Button variant="link" className={styles.socialButton}>
              <Facebook className={styles.icon} />
            </Button>
            <Button variant="link" className={styles.socialButton}>
              <Youtube className={styles.icon} />
            </Button>
            <Button variant="link" className={styles.socialButton}>
              <Instagram className={styles.icon} />
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};
