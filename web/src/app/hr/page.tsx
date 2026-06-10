import styles from "@/components/Dashboard/Dashboard.module.css";

export default function HRPage() {
  return (
    <div className={`${styles.dashboard} animate-fade-in`}>
      <header className={styles.header}>
        <div>
          <h1>HR & Team Directory 👥</h1>
          <p>Manage your employees, attendance, and payroll.</p>
        </div>
        <div className={styles.headerAction}>
          <button className="glass">+ Add Employee</button>
        </div>
      </header>

      <section className={styles.mainGrid}>
        <div className={styles.leftColumn} style={{ gridColumn: "span 2" }}>
          <div className={`${styles.card} glass`}>
            <h3>Employee Directory</h3>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Role</th>
                  <th>Department</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Sarah Connor</td>
                  <td>Lead Designer</td>
                  <td>Design</td>
                  <td><span className={styles.statusPaid}>Active</span></td>
                </tr>
                <tr>
                  <td>John Smith</td>
                  <td>Backend Developer</td>
                  <td>Engineering</td>
                  <td><span className={styles.statusPaid}>Active</span></td>
                </tr>
                <tr>
                  <td>Emily Davis</td>
                  <td>Marketing Manager</td>
                  <td>Marketing</td>
                  <td><span className={styles.statusPending}>On Leave</span></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}
