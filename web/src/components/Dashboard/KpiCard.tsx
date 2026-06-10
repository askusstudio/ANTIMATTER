import styles from "./Dashboard.module.css";

interface KpiCardProps {
  title: string;
  value: string;
  trend: string;
  icon: string;
  color: string;
}

export function KpiCard({ title, value, trend, icon, color }: KpiCardProps) {
  const isPositive = trend.startsWith("+");

  return (
    <div className={`${styles.kpiCard} glass`}>
      <div className={styles.kpiHeader}>
        <span className={styles.kpiTitle}>{title}</span>
        <div className={styles.kpiIcon} style={{ backgroundColor: `${color}20`, color }}>
          {icon}
        </div>
      </div>
      <div className={styles.kpiBody}>
        <span className={styles.kpiValue}>{value}</span>
        <span className={`${styles.kpiTrend} ${isPositive ? styles.trendPos : styles.trendNeg}`}>
          {trend}
        </span>
      </div>
    </div>
  );
}
