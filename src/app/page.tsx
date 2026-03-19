import DashboardLayout from "@/components/layout/DashboardLayout";
import styles from "./page.module.css";

export default function HomePage() {
  return (
    <DashboardLayout>
      <div className={styles.summaryGrid}>
        <div className={`${styles.card} glass`}>
          <p className={styles.cardLabel}>Hoy - Reservas</p>
          <h3 className={styles.cardValue}>12</h3>
          <span className={styles.cardTrend}>+2 desde ayer</span>
        </div>

        <div className={`${styles.card} glass`}>
          <p className={styles.cardLabel}>Hoy - Ingresos</p>
          <h3 className={styles.cardValue}>1.450 €</h3>
          <span className={styles.cardTrend}>+15% vs media</span>
        </div>

        <div className={`${styles.card} glass`}>
          <p className={styles.cardLabel}>Embarcaciones Activas</p>
          <h3 className={styles.cardValue}>8 / 10</h3>
          <span className={styles.cardStatus}>2 en mantenimiento</span>
        </div>

        <div className={`${styles.card} glass`}>
          <p className={styles.cardLabel}>Próxima Salida</p>
          <h3 className={styles.cardValue}>11:30</h3>
          <span className={styles.cardDetail}>Jetski x3 - Puerto Deportivo</span>
        </div>
      </div>

      <div className={styles.mainGrid}>
        <div className={`${styles.wideCard} glass`}>
          <div className={styles.cardHeader}>
            <h4>Vista Rápida del Día</h4>
            <button className={styles.viewAllBtn}>Ver Calendario</button>
          </div>
          <div className={styles.placeholderTable}>
            <p className="text-dim">Cargando datos de disponibilidad en tiempo real...</p>
          </div>
        </div>

        <div className={`${styles.verticalCard} glass`}>
          <div className={styles.cardHeader}>
            <h4>Alertas del Agente IA</h4>
          </div>
          <div className={styles.aiAlerts}>
            <div className={styles.alertItem}>
              <span className={styles.alertIcon}>⚠️</span>
              <p>Conflicto potencial en Puerto Deportivo a las 16:00 (Solo una embarcación disponible).</p>
            </div>
            <div className={styles.alertItem}>
              <span className={styles.alertIcon}>🌤️</span>
              <p>Previsión de viento fuerte a partir de las 18:00. Avisar a clientes de Parasailing.</p>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
