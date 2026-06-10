"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./Sidebar.module.css";
import { useState } from "react";

const navigation = [
  { name: "Dashboard", href: "/", icon: "📊" },
  { name: "HR & Team", href: "/hr", icon: "👥" },
  { name: "Sales & CRM", href: "/crm", icon: "🤝" },
  { name: "Projects", href: "/projects", icon: "📋" },
  { name: "Finance", href: "/finance", icon: "💰" },
  { name: "Reports", href: "/reports", icon: "📈" },
];

export function Sidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside className={`${styles.sidebar} ${collapsed ? styles.collapsed : ""}`}>
      <div className={styles.logoContainer}>
        <div className={styles.logo}>
          <span className={styles.logoIcon}>A</span>
          {!collapsed && <span className="gradient-text">ANTIMATTER</span>}
        </div>
        <button 
          className={styles.collapseBtn} 
          onClick={() => setCollapsed(!collapsed)}
        >
          {collapsed ? "»" : "«"}
        </button>
      </div>

      <nav className={styles.nav}>
        <ul>
          {navigation.map((item) => {
            const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <li key={item.name}>
                <Link
                  href={item.href}
                  className={`${styles.navLink} ${isActive ? styles.active : ""}`}
                  title={collapsed ? item.name : undefined}
                >
                  <span className={styles.icon}>{item.icon}</span>
                  {!collapsed && <span className={styles.label}>{item.name}</span>}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className={styles.sidebarBottom}>
        <Link href="/settings" className={`${styles.navLink} ${pathname === "/settings" ? styles.active : ""}`}>
          <span className={styles.icon}>⚙️</span>
          {!collapsed && <span className={styles.label}>Settings</span>}
        </Link>
      </div>
    </aside>
  );
}
