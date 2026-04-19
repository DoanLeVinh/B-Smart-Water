import { useState } from "react";
import { useNavigate, NavLink } from "react-router-dom";
import { useAuth, type UserRole } from "../../auth/AuthContext";
import { useLanguage } from "../../i18n/LanguageContext";
import "./LoginPage.css";

type TabKey = "customer" | "staff" | "admin";
const ROLE_REDIRECT: Record<UserRole, string> = {
  customer: "/portal", staff: "/staff", technician: "/tech",
  support: "/support-staff", admin: "/admin",
};
const TABS: { key: TabKey; label: string; sub: string; demo: [string, string] }[] = [
  { key: "customer", label: "Khách hàng",    sub: "Tra cứu hóa đơn, thanh toán, báo sự cố", demo: ["kh001", "123456"] },
  { key: "staff",    label: "Nhân viên",     sub: "Ghi chỉ số, đồng bộ ca làm việc",        demo: ["nv001", "123456"] },
  { key: "admin",    label: "Quản trị viên", sub: "Quản lý toàn hệ thống BIWASE",            demo: ["admin", "admin"]  },
];

export default function LoginPage() {
  const { login, isAuthenticated, user } = useAuth();
  const { lang, setLang } = useLanguage();
  const navigate = useNavigate();

  const [tab, setTab]         = useState<TabKey>("customer");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading]   = useState(false);
  const [error, setError]       = useState("");

  if (isAuthenticated && user) {
    navigate(ROLE_REDIRECT[user.role] ?? "/portal", { replace: true });
    return null;
  }

  const current = TABS.find(t => t.key === tab)!;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    const u = username.trim() || current.demo[0];
    const p = password         || current.demo[1];
    const res = await login(u, p);
    setLoading(false);
    if (!res.success) setError(res.error ?? "Tên đăng nhập hoặc mật khẩu không đúng.");
  };

  const fillDemo = () => { setUsername(current.demo[0]); setPassword(current.demo[1]); };

  return (
    <div className="login-page">
      {/* ── Sticky nav ── */}
      <header className="login-nav">
        <NavLink to="/" className="login-nav__brand">B-Smart Water</NavLink>
        <div className="login-nav__right">
          <div className="lang-toggle">
            <button className={`lang-btn${lang==="vi"?" active":""}`} onClick={()=>setLang("vi")}>VI</button>
            <button className={`lang-btn${lang==="en"?" active":""}`} onClick={()=>setLang("en")}>EN</button>
          </div>
          <NavLink to="/" className="btn-pill-dark" style={{ fontSize: 13 }}>← Trang chủ</NavLink>
        </div>
      </header>

      {/* ── Background ── */}
      <div className="login-bg" aria-hidden>
        <div className="login-bg__orb login-bg__orb--1" />
        <div className="login-bg__orb login-bg__orb--2" />
      </div>

      {/* ── Card ── */}
      <div className="login-card anim-fade-up">
        {/* Role tabs */}
        <div className="login-tabs">
          {TABS.map(t => (
            <button key={t.key}
              className={`login-tab${tab === t.key ? " login-tab--active" : ""}`}
              onClick={() => { setTab(t.key); setError(""); setUsername(""); setPassword(""); }}>
              {t.label}
            </button>
          ))}
        </div>

        <div className="login-card__body">
          <div className="login-card__intro">
            <h1 className="login-card__title">Đăng nhập hệ thống</h1>
            <p className="login-card__sub">{current.sub}</p>
          </div>

          <form onSubmit={handleSubmit}>
            {error && (
              <div className="alert alert-error" style={{ marginBottom: "var(--sp-16)" }}>
                {error}
              </div>
            )}

            <div className="form-group" style={{ marginBottom: "var(--sp-14)" }}>
              <label className="form-label form-label-req">
                {tab === "customer" ? "Mã khách hàng / SĐT" : "Tên đăng nhập"}
              </label>
              <input type="text" className="form-input"
                value={username} onChange={e => setUsername(e.target.value)}
                placeholder={current.demo[0]} autoFocus autoComplete="username" />
            </div>

            <div className="form-group" style={{ marginBottom: "var(--sp-20)" }}>
              <label className="form-label form-label-req">Mật khẩu</label>
              <input type="password" className="form-input"
                value={password} onChange={e => setPassword(e.target.value)}
                placeholder="••••••••" autoComplete="current-password" />
              <div style={{ textAlign: "right", marginTop: "var(--sp-6)" }}>
                <a href="#" className="login-forgot">Quên mật khẩu?</a>
              </div>
            </div>

            <button type="submit" className="btn btn-blue w-full" style={{ padding: "12px 0", fontSize: "var(--text-body)" }} disabled={loading}>
              {loading ? <><span className="spinner spinner-white" style={{ width: 16, height: 16, borderWidth: 2 }}/> Đang đăng nhập...</> : "Đăng nhập"}
            </button>

            <button type="button" className="login-demo" onClick={fillDemo}>
              💡 Dùng tài khoản demo: <strong>{current.demo[0]}</strong>
            </button>
          </form>
        </div>

        <div className="login-card__footer">
          <span>Chưa có tài khoản?</span>
          <a href="#" className="login-register">Đăng ký ngay ›</a>
          <span style={{ color: "var(--text-tertiary)", margin: "0 4px" }}>·</span>
          <a href="tel:1800xxxx" style={{ color: "var(--link-light)", fontSize: "var(--text-sm)" }}>
            Hotline 1800 xxxx
          </a>
        </div>
      </div>
    </div>
  );
}
