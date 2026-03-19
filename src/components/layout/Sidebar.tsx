"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./Sidebar.module.css";

type NavItem = {
    label: string;
    href: string;
    icon: string;
    roles?: string[];
};

const navigation: NavItem[] = [
    { label: "Dashboard", href: "/", icon: "📊" },
    { label: "Ubicaciones", href: "/ubicaciones", icon: "📍" },
    { label: "Embarcaciones", href: "/embarcaciones", icon: "🚢" },
    { label: "Actividades", href: "/actividades", icon: "🤿" },
    { label: "Calendario", href: "/calendario", icon: "🗓️" },
    { label: "Reservas", href: "/reservas", icon: "📋" },
    { label: "Clientes", href: "/clientes", icon: "👥" },
    { label: "Finanzas", href: "/finanzas", icon: "💰", roles: ["owner", "admin"] },
    { label: "Configuración", href: "/configuracion", icon: "⚙️" },
];

export default function Sidebar() {
    const pathname = usePathname();

    return (
        <aside className={styles.sidebar}>
            <div className={styles.logo}>
                <h1>Aquatime</h1>
                <span>Marbella</span>
            </div>

            <nav className={styles.nav}>
                <ul>
                    {navigation.map((item) => {
                        const isActive = pathname === item.href;
                        return (
                            <li key={item.href}>
                                <Link
                                    href={item.href}
                                    className={`${styles.navLink} ${isActive ? styles.active : ""}`}
                                >
                                    <span className={styles.icon}>{item.icon}</span>
                                    <span className={styles.label}>{item.label}</span>
                                </Link>
                            </li>
                        );
                    })}
                </ul>
            </nav>

            <div className={styles.userProfile}>
                <div className={styles.avatar}>👤</div>
                <div className={styles.userInfo}>
                    <p className={styles.userName}>Usuario</p>
                    <p className={styles.userRole}>Cargando...</p>
                </div>
            </div>
        </aside>
    );
}
