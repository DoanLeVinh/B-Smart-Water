import { NavLink, useNavigate, Outlet } from "react-router-dom";
import { useAuth, type UserRole } from "../auth/AuthContext";
import { useLanguage } from "../i18n/LanguageContext";
import "./PortalLayout.css";
import "../styles/customer.css";
import type { JSX } from "react";

/* ── Nav configs ─────────────────────────────────────────────── */
const CUSTOMER_NAV = [
  { to: "/portal",          label: "Tổng quan",            icon: "grid",     exact: true  },
  { to: "/portal/bills",    label: "Hóa đơn & Thanh toán", icon: "invoice",  exact: false },
  { to: "/portal/meter",    label: "Đồng hồ nước",         icon: "meter",    exact: false },
  { to: "/portal/support",  label: "Báo sự cố",            icon: "wrench",   exact: false },
  { to: "/portal/services", label: "Dịch vụ & Biểu giá",  icon: "services", exact: false },
  { to: "/portal/profile",  label: "Hồ sơ của tôi",        icon: "person",   exact: false },
];

const STAFF_NAV = [
  { to: "/staff",          label: "Ca làm việc",     icon: "grid",    exact: true  },
  { to: "/staff/meter",    label: "Ghi chỉ số",      icon: "meter",   exact: false },
  { to: "/staff/sync",     label: "Đồng bộ",         icon: "sync",    exact: false },
  { to: "/staff/history",  label: "Lịch sử ca",      icon: "history", exact: false },
  { to: "/staff/profile",  label: "Hồ sơ",           icon: "person",  exact: false },
];

const ADMIN_GROUPS = [
  { group: "Tổng quan", items: [
    { to: "/admin",              label: "Dashboard",          icon: "grid"     },
    { to: "/admin/reports",      label: "Báo cáo & Thống kê", icon: "chart"    },
  ]},
  { group: "Quản lý", items: [
    { to: "/admin/customers",    label: "Khách hàng",         icon: "users"    },
    { to: "/admin/staff",        label: "Nhân viên",          icon: "person"   },
  ]},
  { group: "Vận hành", items: [
    { to: "/admin/billing",      label: "Hóa đơn",            icon: "invoice"  },
    { to: "/admin/pricing",      label: "Bảng giá & Phí",     icon: "price"    },
    { to: "/admin/tickets",      label: "Sự cố",              icon: "wrench"   },
    { to: "/admin/meters",       label: "Đồng hồ",            icon: "meter"    },
  ]},
  { group: "Hệ thống", items: [
    { to: "/admin/system",       label: "Cài đặt hệ thống",   icon: "gear"     },
    { to: "/admin/content",      label: "Quản lý nội dung",   icon: "doc"      },
    { to: "/admin/audit",        label: "Nhật ký",            icon: "history"  },
  ]},
];

const ROLE_HOME: Record<UserRole, string> = {
  customer: "/portal", staff: "/staff", technician: "/tech",
  support: "/support-staff", admin: "/admin",
};

/* ── Icon SVGs (minimal, SF-symbol-like) ────────────────────── */
const Icon = ({ name }: { name: string }) => {
  const icons: Record<string, JSX.Element> = {
    grid:    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><rect x="1" y="1" width="6" height="6" rx="1.5"/><rect x="9" y="1" width="6" height="6" rx="1.5"/><rect x="1" y="9" width="6" height="6" rx="1.5"/><rect x="9" y="9" width="6" height="6" rx="1.5"/></svg>,
    invoice: <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><path d="M3 2h10a1 1 0 011 1v10a1 1 0 01-1 1H3a1 1 0 01-1-1V3a1 1 0 011-1zm1 3v1h8V5H4zm0 3v1h8V8H4zm0 3v1h5v-1H4z"/></svg>,
    meter:   <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><circle cx="8" cy="8" r="6" fill="none" stroke="currentColor" strokeWidth="1.5"/><path d="M8 8L11 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/><circle cx="8" cy="8" r="1.5"/></svg>,
    wrench:  <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><path d="M10.5 1.5a3.5 3.5 0 00-3.4 4.3L2.5 10.5a1.5 1.5 0 002.1 2.1L9.2 8a3.5 3.5 0 003.8-4.6L11.3 5l-1.5-1.5 1.6-1.7a3.5 3.5 0 00-.9-.3z"/></svg>,
    services:<svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><path d="M8 1L10 5.5h4.5l-3.6 2.6 1.4 4.4L8 10 3.7 12.5l1.4-4.4L1.5 5.5H6z"/></svg>,
    person:  <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><circle cx="8" cy="5" r="3"/><path d="M2 14c0-3.3 2.7-6 6-6s6 2.7 6 6"/></svg>,
    sync:    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><path d="M3 8a5 5 0 019.4-2.4L13 4v3h-3l1.2-1.2A4 4 0 104 9.8L3 10a5 5 0 010-2zm10 0a5 5 0 01-9.4 2.4L3 12v-3h3l-1.2 1.2A4 4 0 0012 6.2L13 6a5 5 0 010 2z"/></svg>,
    history: <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><circle cx="8" cy="8" r="6" fill="none" stroke="currentColor" strokeWidth="1.5"/><path d="M8 5v3l2 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>,
    chart:   <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><rect x="1" y="8" width="3" height="6" rx="1"/><rect x="6" y="5" width="3" height="9" rx="1"/><rect x="11" y="2" width="3" height="12" rx="1"/></svg>,
    users:   <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><circle cx="6" cy="5" r="2.5"/><path d="M1 13c0-2.8 2.2-5 5-5s5 2.2 5 5"/><circle cx="12" cy="5" r="2" opacity=".6"/><path d="M12 9c1.7.4 3 2 3 4" opacity=".6"/></svg>,
    price:   <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><path d="M2 4h8l4 4-4 4H2l4-4-4-4z"/></svg>,
    gear:    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><circle cx="8" cy="8" r="2"/><path d="M8 1l1 2.2a6 6 0 011.7 1L13 3.5l1.5 2.6-2 1.5a6 6 0 010 1.8l2 1.5L13 13l-2.3-1.2A6 6 0 019 13.8L8 16l-1-2.2A6 6 0 015.3 12.8L3 14l-1.5-2.6 2-1.5a6 6 0 010-1.8l-2-1.5L3 4l2.3 1.2A6 6 0 017 3.2z"/></svg>,
    doc:     <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><path d="M4 2h5l4 4v8a1 1 0 01-1 1H4a1 1 0 01-1-1V3a1 1 0 011-1zm5 0v4h4M5 7h6M5 9.5h6M5 12h4"/></svg>,
  };
  return icons[name] || icons.grid;
};

/* ── Sidebar ─────────────────────────────────────────────────── */
function Sidebar({ role }: { role: UserRole }) {
  const flatNav = role === "customer" ? CUSTOMER_NAV : role === "staff" ? STAFF_NAV : null;
  const groupedNav = role === "admin" ? ADMIN_GROUPS : null;

  return (
    <aside className="portal-sidebar">
      {flatNav && (
        <nav className="sidebar-nav">
          {flatNav.map(item => (
            <NavLink key={item.to} to={item.to} end={item.exact}
              className={({ isActive }) => `sidebar-link${isActive ? " sidebar-link--active" : ""}`}>
              <span className="sidebar-link__icon"><Icon name={item.icon} /></span>
              <span className="sidebar-link__label">{item.label}</span>
            </NavLink>
          ))}
        </nav>
      )}
      {groupedNav && (
        <nav className="sidebar-nav">
          {groupedNav.map(g => (
            <div key={g.group} className="sidebar-group">
              <div className="sidebar-group__title">{g.group}</div>
              {g.items.map(item => (
                <NavLink key={item.to} to={item.to} end={item.to === "/admin"}
                  className={({ isActive }) => `sidebar-link${isActive ? " sidebar-link--active" : ""}`}>
                  <span className="sidebar-link__icon"><Icon name={item.icon} /></span>
                  <span className="sidebar-link__label">{item.label}</span>
                </NavLink>
              ))}
            </div>
          ))}
        </nav>
      )}
    </aside>
  );
}

/* ── PortalLayout ────────────────────────────────────────────── */
export default function PortalLayout() {
  const { user, logout } = useAuth();
  const { lang, setLang } = useLanguage();
  const navigate = useNavigate();

  if (!user) return null;

  const isCustomer = user.role === "customer";

  return (
    <div className={`portal-layout${isCustomer ? " portal-layout--customer" : ""}`}>
      {/* Navigation */}
      <header className={`portal-nav${isCustomer ? " portal-nav--customer" : ""}`}>
        {/* Brand */}
        <NavLink to={ROLE_HOME[user.role]} className="portal-brand">
          {isCustomer ? (
            <img src="/logo.png" alt="B-Smart Water" className="portal-brand__logo" />
          ) : (
            <span className="portal-brand__name">B-Smart Water</span>
          )}
        </NavLink>

        {!isCustomer && (
          <div className="portal-nav__center">
            <span className="portal-nav__title">
              {user.role === "admin" ? "Quản trị hệ thống" : "Cổng nhân viên"}
            </span>
          </div>
        )}

        <div className="portal-nav__right">
          <div className="lang-toggle">
            <button className={`lang-btn${lang === "vi" ? " active" : ""}`} onClick={() => setLang("vi")}>VI</button>
            <button className={`lang-btn${lang === "en" ? " active" : ""}`} onClick={() => setLang("en")}>EN</button>
          </div>

          <div className="portal-user">
            <div className={`portal-user__avatar${isCustomer ? " portal-user__avatar--customer" : ""}`}>
              {user.name.charAt(0).toUpperCase()}
            </div>
            <div className="portal-user__info">
              <div className="portal-user__name">{user.name}</div>
              <div className="portal-user__role">
                {user.role === "customer" ? "Khách hàng" : user.role === "staff" ? "Nhân viên GS" : "Quản trị viên"}
              </div>
            </div>
          </div>

          <button className={`portal-signout${isCustomer ? " portal-signout--customer" : ""}`}
            onClick={() => { logout(); navigate("/login"); }}>
            Đăng xuất
          </button>
        </div>
      </header>

      <div className="portal-body">
        <Sidebar role={user.role} />
        <main className="portal-main">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
