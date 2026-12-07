'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Building2,
  DraftingCompass,
  House,
  Mail,
  Route,
  Users,
} from 'lucide-react';

import styles from './BottomBar.module.css';

const items = [
  { label: 'Inicio', href: '/', icon: House },
  { label: 'Nosotros', href: '/nosotros', icon: Users },
  { label: 'Servicios', href: '/servicios', icon: DraftingCompass },
  { label: 'Método', href: '/metodologia', icon: Route },
  { label: 'Proyectos', href: '/proyectos', icon: Building2 },
  { label: 'Contacto', href: '/contacto', icon: Mail },
];

export default function BottomBar() {
  const pathname = usePathname();

  const isActive = (href: string) =>
    href === '/'
      ? pathname === '/'
      : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <nav
      className={styles.bar}
      aria-label="Navegación rápida"
    >
      {items.map((item) => {
        const Icon = item.icon;
        const active = isActive(item.href);

        return (
          <Link
            key={item.href}
            href={item.href}
            className={`${styles.item} ${active ? styles.active : ''}`}
            aria-current={active ? 'page' : undefined}
            aria-label={item.label}
          >
            <span className={styles.icon}>
              <Icon
                size={18}
                strokeWidth={1.8}
                aria-hidden="true"
              />
            </span>

            <span className={styles.label}>
              <span>{item.label}</span>
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
