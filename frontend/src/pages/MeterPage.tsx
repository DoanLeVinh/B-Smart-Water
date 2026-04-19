import { useState } from "react";
import { useLanguage } from "../i18n/LanguageContext";
import "./MeterPage.css";

interface MeterReading {
  id: string;
  meterCode: string;
  customerName: string;
  oldIndex: number;
  newIndex?: number;
  status: "pending" | "done" | "abnormal";
}

const MOCK_METERS: MeterReading[] = [
  { id: "1", meterCode: "DH-00123", customerName: "Nguyễn Văn A", oldIndex: 1250, status: "done", newIndex: 1310 },
  { id: "2", meterCode: "DH-00124", customerName: "Trần Thị B", oldIndex: 890, status: "pending" },
  { id: "3", meterCode: "DH-00125", customerName: "Lê Văn C", oldIndex: 2100, status: "abnormal", newIndex: 2098 },
  { id: "4", meterCode: "DH-00126", customerName: "Phạm Thị D", oldIndex: 450, status: "pending" },
  { id: "5", meterCode: "DH-00127", customerName: "Hoàng Văn E", oldIndex: 3200, status: "pending" },
];

export default function MeterPage() {
  const { t } = useLanguage();
  const [loggedIn, setLoggedIn] = useState(false);
  const [empId, setEmpId] = useState("");
  const [password, setPassword] = useState("");
  const [loginErr, setLoginErr] = useState("");
  const [loginLoading, setLoginLoading] = useState(false);
  const [isOffline] = useState(false);
  const [selectedMeter, setSelectedMeter] = useState<MeterReading | null>(null);
  const [newIndex, setNewIndex] = useState("");
  const [syncing, setSyncing] = useState(false);
  const [synced, setSynced] = useState(false);
  const [meters, setMeters] = useState<MeterReading[]>(MOCK_METERS);

  const done = meters.filter(m => m.status === "done").length;
  const warn = newIndex && selectedMeter ? parseInt(newIndex) < selectedMeter.oldIndex : false;

  const handleLogin = async () => {
    setLoginLoading(true);
    await new Promise(r => setTimeout(r, 1000));
    setLoginLoading(false);
    if (empId === "NV001" && password === "123456") {
      setLoggedIn(true);
      setLoginErr("");
    } else {
      setLoginErr("Sai mã nhân viên hoặc mật khẩu. Demo: NV001 / 123456");
    }
  };

  const handleSaveReading = () => {
    if (!selectedMeter || !newIndex) return;
    setMeters(prev => prev.map(m => m.id === selectedMeter.id
      ? { ...m, newIndex: parseInt(newIndex), status: warn ? "abnormal" : "done" }
      : m
    ));
    setSelectedMeter(null);
    setNewIndex("");
  };

  const handleSync = async () => {
    setSyncing(true);
    await new Promise(r => setTimeout(r, 1800));
    setSyncing(false);
    setSynced(true);
    setTimeout(() => setSynced(false), 3000);
  };

  if (!loggedIn) {
    return (
      <main className="meter-page page-enter">
        <div className="meter-login section section--dark">
          <div className="meter-login__card">
            <div className="meter-login__icon">💧</div>
            <h1 className="text-section-heading meter-login__title">{t.meter.login_title}</h1>
            <p className="text-caption meter-login__sub">{t.meter.subtitle}</p>
            <div className="form-group">
              <label htmlFor="meter-emp-id" className="form-label" style={{ color: "rgba(255,255,255,0.7)" }}>
                {t.meter.label_employee_id}
              </label>
              <input
                id="meter-emp-id"
                className="form-input form-input--dark"
                type="text"
                placeholder={t.meter.placeholder_employee_id}
                value={empId}
                onChange={e => setEmpId(e.target.value)}
                onKeyDown={e => e.key === "Enter" && handleLogin()}
              />
            </div>
            <div className="form-group">
              <label htmlFor="meter-password" className="form-label" style={{ color: "rgba(255,255,255,0.7)" }}>
                {t.meter.label_password}
              </label>
              <input
                id="meter-password"
                className="form-input form-input--dark"
                type="password"
                placeholder={t.meter.placeholder_password}
                value={password}
                onChange={e => setPassword(e.target.value)}
                onKeyDown={e => e.key === "Enter" && handleLogin()}
              />
            </div>
            {loginErr && <p className="bill-error text-caption">{loginErr}</p>}
            <button
              id="btn-meter-login"
              className="btn btn-primary-blue meter-login__btn"
              onClick={handleLogin}
              disabled={loginLoading}
            >
              {loginLoading ? <><span className="spinner" /> {t.common.loading}</> : t.meter.btn_login}
            </button>
            <p className="text-micro meter-login__hint" style={{ color: "rgba(255,255,255,0.35)" }}>
              Demo: <strong style={{ color: "rgba(255,255,255,0.6)" }}>NV001</strong> / <strong style={{ color: "rgba(255,255,255,0.6)" }}>123456</strong>
            </p>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="meter-page page-enter">
      {/* Header bar */}
      <div className="meter-header section--dark">
        <div className="meter-header__inner">
          <div>
            <h1 className="text-tile-heading meter-header__title">{t.meter.title}</h1>
            <p className="text-micro meter-header__progress" style={{ color: "rgba(255,255,255,0.55)" }}>
              {t.meter.progress.replace("{done}", String(done)).replace("{total}", String(meters.length))}
            </p>
          </div>
          <div className="meter-header__actions">
            <button
              id="btn-meter-sync"
              className={`btn meter-sync-btn${synced ? " meter-sync-btn--ok" : ""}`}
              onClick={handleSync}
              disabled={syncing}
            >
              {syncing ? <><span className="spinner" /> {t.meter.btn_sync}</> : synced ? "✓ " + t.meter.btn_sync_ok : t.meter.btn_sync}
            </button>
            <button className="btn meter-logout-btn" onClick={() => setLoggedIn(false)}>
              {t.meter.logout}
            </button>
          </div>
        </div>
      </div>

      {isOffline && (
        <div className="meter-offline-banner">
          <span className="text-caption-bold">{t.meter.offline_banner}</span>
        </div>
      )}

      <div className="meter-body section section--light">
        <div className="container meter-body__grid">
          {/* Meter list */}
          <div className="meter-list">
            {meters.map((m, i) => (
              <div
                key={m.id}
                className={`meter-item card card--white${selectedMeter?.id === m.id ? " meter-item--selected" : ""} meter-item--${m.status}`}
                onClick={() => { setSelectedMeter(m); setNewIndex(m.newIndex?.toString() ?? ""); }}
                role="button"
                tabIndex={0}
                onKeyDown={e => e.key === "Enter" && setSelectedMeter(m)}
                aria-label={`Đồng hồ ${m.meterCode}`}
              >
                <div className="meter-item__num text-micro">{i + 1}</div>
                <div className="meter-item__info">
                  <p className="text-body-emphasis meter-item__code">{m.meterCode}</p>
                  <p className="text-caption meter-item__name">{m.customerName}</p>
                  <p className="text-micro meter-item__old">Chỉ số cũ: {m.oldIndex}</p>
                </div>
                <div className="meter-item__status">
                  {m.status === "done" && <span className="badge badge--paid">✓</span>}
                  {m.status === "abnormal" && <span className="badge badge--overdue">⚠</span>}
                  {m.status === "pending" && <span className="badge badge--open">•</span>}
                </div>
              </div>
            ))}
          </div>

          {/* Reading form */}
          <div className="meter-form-wrap">
            {selectedMeter ? (
              <div className="meter-form card card--white">
                <h3 className="text-tile-heading">{selectedMeter.meterCode}</h3>
                <p className="text-body meter-form__customer">{selectedMeter.customerName}</p>
                <div className="meter-form__row">
                  <span className="text-caption">{t.meter.label_old_index}</span>
                  <span className="text-body-emphasis">{selectedMeter.oldIndex}</span>
                </div>
                <div className="form-group">
                  <label htmlFor="new-reading" className="form-label">{t.meter.label_new_index}</label>
                  <input
                    id="new-reading"
                    type="number"
                    className={`form-input${warn ? " form-input--warn" : ""}`}
                    value={newIndex}
                    onChange={e => setNewIndex(e.target.value)}
                    min={0}
                  />
                </div>
                {newIndex && !warn && parseInt(newIndex) >= selectedMeter.oldIndex && (
                  <p className="meter-consumption text-body-emphasis">
                    {t.meter.label_consumption}: {parseInt(newIndex) - selectedMeter.oldIndex} m³
                  </p>
                )}
                {warn && (
                  <div className="meter-warn text-caption">{t.meter.warn_lower}</div>
                )}
                <button
                  id="btn-save-reading"
                  className="btn btn-primary-blue meter-save-btn"
                  onClick={handleSaveReading}
                  disabled={!newIndex}
                >
                  {t.meter.btn_save}
                </button>
              </div>
            ) : (
              <div className="meter-empty card card--light">
                <p className="text-subheading" style={{ color: "var(--color-text-tertiary-light)", textAlign: "center" }}>
                  ←<br />Chọn đồng hồ để ghi chỉ số
                </p>
              </div>
            )}

            {/* Progress bar */}
            <div className="meter-progress-card card card--dark">
              <p className="text-caption-bold" style={{ color: "rgba(255,255,255,0.7)" }}>
                {t.meter.progress.replace("{done}", String(done)).replace("{total}", String(meters.length))}
              </p>
              <div className="meter-progress-bar">
                <div className="meter-progress-fill" style={{ width: `${(done / meters.length) * 100}%` }} />
              </div>
              <p className="text-micro" style={{ color: "rgba(255,255,255,0.4)" }}>
                {t.meter.pending_count.replace("{n}", String(meters.length - done))}
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
