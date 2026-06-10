import styles from "@/components/Dashboard/Dashboard.module.css";

export default function CRMPage() {
  return (
    <div className={`${styles.dashboard} animate-fade-in`}>
      <header className={styles.header}>
        <div>
          <h1>Sales & CRM 🤝</h1>
          <p>Track leads, manage client relationships, and close deals.</p>
        </div>
        <div className={styles.headerAction}>
          <button className="glass">+ New Lead</button>
        </div>
      </header>

      <section className={styles.mainGrid}>
        <div className={styles.leftColumn} style={{ gridColumn: "span 2" }}>
          <div className={`${styles.card} glass`}>
            <h3>Active Deals Pipeline</h3>
            <div style={{ display: "flex", gap: "1rem", marginTop: "1rem" }}>
              <div style={{ flex: 1, backgroundColor: "var(--bg-hover)", padding: "1rem", borderRadius: "var(--radius-md)" }}>
                <h4>New Leads (3)</h4>
                <div style={{ marginTop: "1rem", padding: "1rem", backgroundColor: "var(--bg-secondary)", borderRadius: "var(--radius-sm)", boxShadow: "var(--shadow-sm)" }}>
                  Tech Corp Redesign
                </div>
              </div>
              <div style={{ flex: 1, backgroundColor: "var(--bg-hover)", padding: "1rem", borderRadius: "var(--radius-md)" }}>
                <h4>Qualified (1)</h4>
                <div style={{ marginTop: "1rem", padding: "1rem", backgroundColor: "var(--bg-secondary)", borderRadius: "var(--radius-sm)", boxShadow: "var(--shadow-sm)" }}>
                  Global Marketing AI
                </div>
              </div>
              <div style={{ flex: 1, backgroundColor: "var(--bg-hover)", padding: "1rem", borderRadius: "var(--radius-md)" }}>
                <h4>Negotiation (2)</h4>
              </div>
              <div style={{ flex: 1, backgroundColor: "var(--bg-hover)", padding: "1rem", borderRadius: "var(--radius-md)" }}>
                <h4>Closed Won (12)</h4>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
