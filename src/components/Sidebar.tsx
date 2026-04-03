'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './Sidebar.module.css';

const NAV_ITEMS = [
  { href: '/',          label: 'Dashboard',  icon: '⊞' },
  { href: '/inventory', label: 'Inventory',  icon: '📦' },
  { href: '/sales',     label: 'Sales',      icon: '🛒' },
  { href: '/reports',   label: 'Reports',    icon: '📊' },
  { href: '/settings',  label: 'Settings',   icon: '⚙' },
];

export default function Sidebar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {/* Mobile topbar */}
      <div className={styles.topbar}>
        <button className={styles.hamburger} onClick={() => setMobileOpen(!mobileOpen)}>
          <span /><span /><span />
        </button>
        <div className={styles.brand}>
          <span className={styles.brandIcon}>⬡</span>
          <span>Inventory</span>
        </div>
      </div>

      {mobileOpen && <div className={styles.overlay} onClick={() => setMobileOpen(false)} />}

      <aside className={`${styles.sidebar} ${mobileOpen ? styles.mobileOpen : ''}`}>
        {/* Logo */}
        <div className={styles.logo}>
          <div className={styles.logoIcon}>⬡</div>
          <span className={styles.logoText}>Inventory</span>
        </div>

        {/* Nav */}
        <nav className={styles.nav}>
          {NAV_ITEMS.map(item => {
            const active = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`${styles.navItem} ${active ? styles.active : ''}`}
                onClick={() => setMobileOpen(false)}
              >
                <span className={styles.navIcon}>{item.icon}</span>
                <span className={styles.navLabel}>{item.label}</span>
                {active && <div className={styles.activeBar} />}
              </Link>
            );
          })}
        </nav>

        {/* Footer */}
        <div className={styles.footer}>
          <div className={styles.demoPill}>
            <div className={styles.demoDot} />
            <span>Demo Mode</span>
          </div>
          <div className={styles.footerUser}>
            <div className={styles.avatar}>Z</div>
            <div className={styles.userInfo}>
              <div className={styles.userName}>Zylker Store</div>
              <div className={styles.userRole}>Admin</div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
