"use client";

import Sidebar from "./Sidebar";
import styles from "./DashboardLayout.module.css";

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className={styles.container}>
            <Sidebar />
            <main className={styles.mainContent}>
                <header className={styles.header}>
                    <div className={styles.pageTitle}>
                        {/* Aquí se podría detectar la ruta actual para mostrar el título */}
                        <h2>Resumen General</h2>
                    </div>
                    <div className={styles.headerActions}>
                        <button className={styles.notificationBtn}>🔔</button>
                        <div className={styles.dateInfo}>
                            {new Date().toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' })}
                        </div>
                    </div>
                </header>
                <section className={styles.content}>
                    {children}
                </section>
            </main>
        </div>
    );
}
