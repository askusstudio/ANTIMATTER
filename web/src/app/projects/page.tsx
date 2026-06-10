import styles from "@/components/Dashboard/Dashboard.module.css";

export default function ProjectsPage() {
  return (
    <div className={`${styles.dashboard} animate-fade-in`}>
      <header className={styles.header}>
        <div>
          <h1>Projects 📋</h1>
          <p>Manage your active projects and task boards.</p>
        </div>
        <div className={styles.headerAction}>
          <button className="glass">+ New Project</button>
        </div>
      </header>

      <section className={styles.kpiGrid}>
        <div className={`${styles.card} glass`} style={{ padding: "1.5rem" }}>
          <h3 style={{ marginBottom: "1rem" }}>Project Alpha</h3>
          <p className="small-text">Website Redesign</p>
          <div style={{ marginTop: "1rem", backgroundColor: "var(--bg-hover)", height: "8px", borderRadius: "4px" }}>
            <div style={{ width: "70%", backgroundColor: "var(--success)", height: "100%", borderRadius: "4px" }}></div>
          </div>
          <p className="small-text" style={{ marginTop: "0.5rem" }}>70% Complete</p>
        </div>
        
        <div className={`${styles.card} glass`} style={{ padding: "1.5rem" }}>
          <h3 style={{ marginBottom: "1rem" }}>Project Beta</h3>
          <p className="small-text">Mobile App Development</p>
          <div style={{ marginTop: "1rem", backgroundColor: "var(--bg-hover)", height: "8px", borderRadius: "4px" }}>
            <div style={{ width: "35%", backgroundColor: "var(--brand-primary)", height: "100%", borderRadius: "4px" }}></div>
          </div>
          <p className="small-text" style={{ marginTop: "0.5rem" }}>35% Complete</p>
        </div>
      </section>
    </div>
  );
}
