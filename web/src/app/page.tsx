import styles from "@/components/Dashboard/Dashboard.module.css";
import { KpiCard } from "@/components/Dashboard/KpiCard";

export default function Dashboard() {
  return (
    <div className={`${styles.dashboard} animate-fade-in`}>
      <header className={styles.header}>
        <div>
          <h1>Founder Dashboard 🚀</h1>
          <p>ANTIMATTER HQ Overview - Real-time company performance metrics.</p>
        </div>
        <div className={styles.headerAction}>
          <button className="glass">Generate Report</button>
        </div>
      </header>

      {/* Row 1: Financial Health */}
      <section className={styles.kpiGrid}>
        <KpiCard title="Revenue Today" value="$8,450" trend="+14%" icon="📈" color="var(--success)" />
        <KpiCard title="Revenue This Month" value="$124,500" trend="+12%" icon="💵" color="var(--success)" />
        <KpiCard title="Profit Margin" value="38%" trend="+2%" icon="💎" color="var(--brand-primary)" />
        <KpiCard title="Expenses" value="$76,200" trend="-4%" icon="📉" color="var(--error)" />
      </section>

      {/* Row 2: Sales & Cashflow */}
      <section className={styles.kpiGrid}>
        <KpiCard title="Outstanding Payments" value="$18,200" trend="-5%" icon="⚠️" color="var(--warning)" />
        <KpiCard title="New Leads" value="128" trend="+24%" icon="🎯" color="var(--info)" />
        <KpiCard title="Closed Deals" value="42" trend="+8%" icon="🤝" color="var(--brand-secondary)" />
        <KpiCard title="Client Retention" value="96%" trend="+1%" icon="🛡️" color="var(--success)" />
      </section>

      {/* Row 3: Operations, Renewals & Team */}
      <section className={styles.threeColGrid}>
        {/* Operations & Attendance */}
        <div className={`${styles.card} glass`}>
          <h3>Operations</h3>
          
          <div className={styles.progressBarContainer}>
            <div className={styles.progressLabel}>
              <span>Team Attendance</span>
              <span>42 / 45 Present</span>
            </div>
            <div className={styles.progressTrack}>
              <div className={styles.progressFill} style={{ width: "93%", backgroundColor: "var(--success)" }}></div>
            </div>
          </div>

          <div className={styles.progressBarContainer} style={{ marginTop: "1rem" }}>
            <div className={styles.progressLabel}>
              <span>Global Project Completion</span>
              <span>78%</span>
            </div>
            <div className={styles.progressTrack}>
              <div className={styles.progressFill} style={{ width: "78%", backgroundColor: "var(--brand-primary)" }}></div>
            </div>
          </div>
        </div>

        {/* Upcoming Renewals */}
        <div className={`${styles.card} glass`}>
          <h3>Upcoming Renewals</h3>
          <div className={styles.listGroup}>
            <div className={styles.listItem}>
              <div className={styles.listInfo}>
                <div className={styles.avatarMini} style={{ background: "var(--warning)" }}>AC</div>
                <div>
                  <div className={styles.itemTitle}>Acme Corp Retainer</div>
                  <div className={styles.itemSubtitle}>Expires in 12 days</div>
                </div>
              </div>
              <span className={`${styles.badge} ${styles.warning}`}>$15,000</span>
            </div>
            <div className={styles.listItem}>
              <div className={styles.listInfo}>
                <div className={styles.avatarMini} style={{ background: "var(--info)" }}>GT</div>
                <div>
                  <div className={styles.itemTitle}>Global Tech License</div>
                  <div className={styles.itemSubtitle}>Expires in 18 days</div>
                </div>
              </div>
              <span className={`${styles.badge} ${styles.primary}`}>$4,500</span>
            </div>
            <div className={styles.listItem}>
              <div className={styles.listInfo}>
                <div className={styles.avatarMini} style={{ background: "var(--error)" }}>NX</div>
                <div>
                  <div className={styles.itemTitle}>Nexus Agency</div>
                  <div className={styles.itemSubtitle}>Expires in 3 days</div>
                </div>
              </div>
              <span className={`${styles.badge} ${styles.warning}`}>$8,000</span>
            </div>
          </div>
        </div>

        {/* Top Performing Employees */}
        <div className={`${styles.card} glass`}>
          <h3>Top Employees</h3>
          <div className={styles.listGroup}>
            <div className={styles.listItem}>
              <div className={styles.listInfo}>
                <div className={styles.avatarMini}>SC</div>
                <div>
                  <div className={styles.itemTitle}>Sarah Connor</div>
                  <div className={styles.itemSubtitle}>Sales Manager</div>
                </div>
              </div>
              <span className={`${styles.badge} ${styles.success}`}>$45k Sold</span>
            </div>
            <div className={styles.listItem}>
              <div className={styles.listInfo}>
                <div className={styles.avatarMini}>ED</div>
                <div>
                  <div className={styles.itemTitle}>Emily Davis</div>
                  <div className={styles.itemSubtitle}>Project Manager</div>
                </div>
              </div>
              <span className={`${styles.badge} ${styles.primary}`}>98% CSAT</span>
            </div>
            <div className={styles.listItem}>
              <div className={styles.listInfo}>
                <div className={styles.avatarMini}>JS</div>
                <div>
                  <div className={styles.itemTitle}>John Smith</div>
                  <div className={styles.itemSubtitle}>Backend Dev</div>
                </div>
              </div>
              <span className={`${styles.badge} ${styles.primary}`}>42 Commits</span>
            </div>
          </div>
        </div>
      </section>
      
      {/* Row 4: Top Performing Clients */}
      <section>
         <div className={`${styles.card} glass`}>
            <h3>Top Performing Clients</h3>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Client Name</th>
                  <th>Industry</th>
                  <th>Active Projects</th>
                  <th>Lifetime Value</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Acme Corp</td>
                  <td>Technology</td>
                  <td>3</td>
                  <td>$145,000</td>
                  <td><span className={styles.statusPaid}>VIP</span></td>
                </tr>
                <tr>
                  <td>Global Tech</td>
                  <td>Software</td>
                  <td>1</td>
                  <td>$85,000</td>
                  <td><span className={styles.statusPaid}>Active</span></td>
                </tr>
                <tr>
                  <td>StartUp Inc</td>
                  <td>Fintech</td>
                  <td>2</td>
                  <td>$42,000</td>
                  <td><span className={styles.statusPaid}>Active</span></td>
                </tr>
              </tbody>
            </table>
         </div>
      </section>
    </div>
  );
}
