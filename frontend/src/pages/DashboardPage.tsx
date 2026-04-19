import { useState } from "react";
import { useLanguage } from "../i18n/LanguageContext";
import "./DashboardPage.css";

const MOCK_STATS = [
  { key: "stat_customers", value: "524,830", trend: "+2.3%" },
  { key: "stat_bills_month", value: "48,291", trend: "+5.1%" },
  { key: "stat_paid_rate", value: "87.4%", trend: "+1.2%" },
  { key: "stat_open_tickets", value: "142", trend: "-8.3%" },
  { key: "stat_revenue", value: "32.4 tỷ", trend: "+4.7%" },
  { key: "stat_overdue", value: "6,118", trend: "-3.1%" },
];

const MOCK_BILLS = [
  { customer: "Nguyễn Văn A", code: "KH001234", amount: "691,416đ", status: "unpaid", date: "18/04/2026" },
  { customer: "Trần Thị B", code: "KH005678", amount: "452,710đ", status: "paid", date: "17/04/2026" },
  { customer: "Lê Văn C", code: "KH009012", amount: "1,203,540đ", status: "overdue", date: "15/04/2026" },
  { customer: "Phạm Thị D", code: "KH003456", amount: "289,320đ", status: "paid", date: "14/04/2026" },
  { customer: "Hoàng Văn E", code: "KH007890", amount: "876,200đ", status: "unpaid", date: "12/04/2026" },
];

const MOCK_TICKETS = [
  { type: "leak", customer: "Nguyễn Văn F", address: "12 Lý Thường Kiệt", priority: "high", status: "open" },
  { type: "pressure", customer: "Trần Thị G", address: "45 Đinh Tiên Hoàng", priority: "medium", status: "open" },
  { type: "billing", customer: "Lê Văn H", address: "78 Nguyễn Huệ", priority: "low", status: "resolved" },
  { type: "other", customer: "Phạm Thị I", address: "23 Trần Phú", priority: "low", status: "open" },
];

const CHART_DATA = [18.2, 21.5, 19.8, 24.1, 22.7, 26.3, 28.9, 27.4, 30.1, 29.8, 31.5, 32.4];
const MONTHS = ["T1","T2","T3","T4","T5","T6","T7","T8","T9","T10","T11","T12"];

const STATUS_CLASS: Record<string, string> = {
  paid: "badge--paid", unpaid: "badge--unpaid", overdue: "badge--overdue", open: "badge--open", resolved: "badge--resolved"
};

const PRIORITY_COLOR: Record<string, string> = {
  high: "#ff3b30", medium: "#ff9500", low: "#34c759"
};

const TYPE_ICON: Record<string, string> = {
  leak: "💧", pressure: "🌊", billing: "📄", other: "🔧"
};

export default function DashboardPage() {
  const { t } = useLanguage();
  const [loggedIn, setLoggedIn] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loginErr, setLoginErr] = useState("");
  const [loginLoading, setLoginLoading] = useState(false);
  const maxVal = Math.max(...CHART_DATA);

  const handleLogin = async () => {
    setLoginLoading(true);
    await new Promise(r => setTimeout(r, 900));
    setLoginLoading(false);
    if (username === "admin" && password === "admin") {
      setLoggedIn(true);
    } else {
      setLoginErr("Demo: admin / admin");
    }
  };

  const getStatLabel = (key: string): string => {
    return (t.dashboard as Record<string, string>)[key] ?? key;
  };

  if (!loggedIn) {
    return (
      <main className="dashboard-page page-enter">
        <div className="dashboard-login section section--dark">
          <div className="dashboard-login__card">
            <div className="dashboard-login__icon">⚡</div>
            <h1 className="text-section-heading dashboard-login__title">{t.dashboard.login_title}</h1>
            <p className="text-caption" style={{ color: "rgba(255,255,255,0.55)", textAlign: "center" }}>
              {t.dashboard.subtitle}
            </p>
            <div className="form-group">
              <label htmlFor="dash-user" className="form-label" style={{ color: "rgba(255,255,255,0.7)" }}>Username</label>
              <input id="dash-user" className="form-input form-input--dark" type="text" placeholder="admin"
                value={username} onChange={e => setUsername(e.target.value)} onKeyDown={e => e.key === "Enter" && handleLogin()} />
            </div>
            <div className="form-group">
              <label htmlFor="dash-pass" className="form-label" style={{ color: "rgba(255,255,255,0.7)" }}>Password</label>
              <input id="dash-pass" className="form-input form-input--dark" type="password" placeholder="••••••"
                value={password} onChange={e => setPassword(e.target.value)} onKeyDown={e => e.key === "Enter" && handleLogin()} />
            </div>
            {loginErr && <p className="bill-error text-caption">{loginErr}</p>}
            <button id="btn-dashboard-login" className="btn btn-primary-blue dashboard-login__btn"
              onClick={handleLogin} disabled={loginLoading}>
              {loginLoading ? <><span className="spinner" />{t.common.loading}</> : t.meter.btn_login}
            </button>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="dashboard-page page-enter">
      {/* Header */}
      <div className="dashboard-header section--dark">
        <div className="dashboard-header__inner">
          <div>
            <h1 className="text-tile-heading" style={{ color: "var(--color-white)" }}>{t.dashboard.title}</h1>
            <p className="text-micro" style={{ color: "rgba(255,255,255,0.45)", marginTop: 4 }}>
              {new Date().toLocaleDateString("vi-VN", { weekday:"long", day:"2-digit", month:"long", year:"numeric" })}
            </p>
          </div>
          <div style={{ display:"flex", gap:"var(--sp-12)", alignItems:"center" }}>
            <button id="btn-dashboard-refresh" className="btn dashboard-action-btn">{t.dashboard.refresh} ↻</button>
            <button className="btn meter-logout-btn" onClick={() => setLoggedIn(false)}>{t.meter.logout}</button>
          </div>
        </div>
      </div>

      <div className="dashboard-body section section--light">
        <div className="container">
          {/* Stat cards */}
          <div className="dashboard-stats">
            {MOCK_STATS.map((s, i) => (
              <div key={i} className="dash-stat-card card card--white">
                <p className="text-caption dash-stat-card__label">{getStatLabel(s.key)}</p>
                <p className="dash-stat-card__value">{s.value}</p>
                <p className={`dash-stat-card__trend text-micro ${s.trend.startsWith("+") ? "trend--up" : "trend--down"}`}>
                  {s.trend}
                </p>
              </div>
            ))}
          </div>

          {/* Chart */}
          <div className="dashboard-chart card card--white">
            <h2 className="text-tile-heading dashboard-section__title">{t.dashboard.chart_title}</h2>
            <div className="bar-chart">
              {CHART_DATA.map((val, i) => (
                <div key={i} className="bar-chart__item">
                  <div className="bar-chart__bar-wrap">
                    <div
                      className="bar-chart__bar"
                      style={{ height: `${(val / maxVal) * 100}%` }}
                      title={`${val} tỷ`}
                    />
                  </div>
                  <span className="bar-chart__label text-nano">{MONTHS[i]}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Tables */}
          <div className="dashboard-tables">
            {/* Recent bills */}
            <div className="dashboard-table-card card card--white">
              <div className="dashboard-table-header">
                <h2 className="text-tile-heading">{t.dashboard.recent_bills}</h2>
                <a href="/bill" className="text-link" style={{ color: "var(--color-link-blue)" }}>
                  {t.dashboard.view_all} →
                </a>
              </div>
              <div className="dash-table-wrap">
                <table className="bill-table">
                  <thead>
                    <tr>
                      <th>{t.dashboard.col_customer}</th>
                      <th>{t.dashboard.col_amount}</th>
                      <th>{t.dashboard.col_status}</th>
                      <th>{t.dashboard.col_date}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {MOCK_BILLS.map((b, i) => (
                      <tr key={i}>
                        <td>
                          <p className="text-body-emphasis">{b.customer}</p>
                          <p className="text-micro" style={{ color: "var(--color-text-tertiary-light)" }}>{b.code}</p>
                        </td>
                        <td>{b.amount}</td>
                        <td><span className={`badge ${STATUS_CLASS[b.status]}`}>{(t.bill as Record<string, string>)["status_" + b.status]}</span></td>
                        <td className="text-caption">{b.date}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Recent tickets */}
            <div className="dashboard-table-card card card--white">
              <div className="dashboard-table-header">
                <h2 className="text-tile-heading">{t.dashboard.recent_tickets}</h2>
                <a href="/support" className="text-link" style={{ color: "var(--color-link-blue)" }}>
                  {t.dashboard.view_all} →
                </a>
              </div>
              <div className="dash-table-wrap">
                <table className="bill-table">
                  <thead>
                    <tr>
                      <th>{t.dashboard.col_type}</th>
                      <th>{t.dashboard.col_customer}</th>
                      <th>{t.dashboard.col_priority}</th>
                      <th>{t.dashboard.col_status}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {MOCK_TICKETS.map((tk, i) => (
                      <tr key={i}>
                        <td>
                          <span className="text-body">{TYPE_ICON[tk.type]}</span>{" "}
                          <span className="text-caption">{(t.support.types as Record<string, string>)[tk.type]}</span>
                        </td>
                        <td>
                          <p className="text-body-emphasis">{tk.customer}</p>
                          <p className="text-micro" style={{ color: "var(--color-text-tertiary-light)" }}>{tk.address}</p>
                        </td>
                        <td>
                          <span className="text-micro" style={{ color: PRIORITY_COLOR[tk.priority], fontWeight: 600 }}>
                            ● {(t.dashboard as Record<string, string>)["priority_" + tk.priority]}
                          </span>
                        </td>
                        <td><span className={`badge ${STATUS_CLASS[tk.status]}`}>{tk.status === "open" ? "Open" : "Resolved"}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

        </div>
      </div>
    </main>
  );
}
