import { useState } from "react";
import { useAuth } from "../../auth/AuthContext";

/* ══════════════════════════════════════════════════════════
   MeterPage — Coinbase-inspired smart meter viewer
   ISP: view-only interface; no mutation of meter data here
   ══════════════════════════════════════════════════════════ */

interface MeterReading { month: string; value: number; m3: number; }

const METER_HISTORY: MeterReading[] = [
  { month: "04/2026", value: 1327, m3: 17 },
  { month: "03/2026", value: 1310, m3: 25 },
  { month: "02/2026", value: 1285, m3: 20 },
  { month: "01/2026", value: 1265, m3: 22 },
  { month: "12/2025", value: 1243, m3: 18 },
  { month: "11/2025", value: 1225, m3: 16 },
];

/* ── Sub: Consumption Trend SVG ───────────────────────── */
function TrendChart({ data }: { data: MeterReading[] }) {
  const reversed = [...data].reverse();
  const values   = reversed.map(d => d.m3);
  const max      = Math.max(...values, 1);
  const W = 440, H = 120;

  const pts = values.map((v, i) => ({
    x: (i / (values.length - 1)) * W,
    y: H - (v / max) * H * 0.85 - 6,
  }));

  const pathD = pts.map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
  const areaD = `${pathD} L${W},${H} L0,${H} Z`;

  return (
    <svg viewBox={`0 0 ${W} ${H + 24}`} style={{ width: "100%", height: "auto" }}>
      {/* Area fill */}
      <defs>
        <linearGradient id="meterGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0052ff" stopOpacity="0.15" />
          <stop offset="100%" stopColor="#0052ff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={areaD} fill="url(#meterGrad)" />
      {/* Line */}
      <path d={pathD} fill="none" stroke="#0052ff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      {/* Dots + labels */}
      {pts.map((p, i) => (
        <g key={i}>
          <circle cx={p.x} cy={p.y} r={4} fill="#0052ff" />
          <text x={p.x} y={p.y - 10} textAnchor="middle" fontSize="10" fill="rgba(10,11,13,0.45)" fontFamily="Inter,sans-serif">
            {values[i]}
          </text>
          <text x={p.x} y={H + 18} textAnchor="middle" fontSize="9" fill="rgba(10,11,13,0.40)" fontFamily="Inter,sans-serif">
            {reversed[i].month.slice(0, 5)}
          </text>
        </g>
      ))}
    </svg>
  );
}

/* ── Sub: Meter Dial ──────────────────────────────────── */
function MeterDial({ value, unit, label }: { value: string; unit: string; label: string }) {
  return (
    <div className="cb-meter-dial">
      <div style={{ textAlign: "center" }}>
        <div className="cb-meter-dial__value">{value}</div>
        <div style={{ fontSize: "0.875rem", color: "#5b616e", marginTop: 2 }}>{unit}</div>
        <div className="cb-meter-dial__label">{label}</div>
      </div>
    </div>
  );
}

/* ── Main Component ───────────────────────────────────── */
export default function MeterPage() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<"overview" | "history">("overview");

  const latest       = METER_HISTORY[0];
  const prev         = METER_HISTORY[1];
  const avgConsump   = Math.round(METER_HISTORY.reduce((s, d) => s + d.m3, 0) / METER_HISTORY.length);
  const trend        = latest.m3 - prev.m3;

  return (
    <div className="customer-portal cb-page">
      {/* ── Page Header ── */}
      <div className="cb-page-header">
        <div>
          <h1 className="cb-page-header__title">Đồng hồ nước</h1>
          <p className="cb-page-header__sub">Mã ĐH: ĐH-00124 (DN20mm) · Mã KH: {user?.customerCode}</p>
        </div>
        <span className="cb-chip cb-chip--green">🟢 Đang hoạt động bình thường</span>
      </div>

      {/* ── Tabs ── */}
      <div className="cb-tabs" style={{ marginBottom: 24 }}>
        <button className={`cb-tab-btn${activeTab === "overview" ? " cb-tab-btn--active" : ""}`}
          onClick={() => setActiveTab("overview")}>Tổng quan</button>
        <button className={`cb-tab-btn${activeTab === "history" ? " cb-tab-btn--active" : ""}`}
          onClick={() => setActiveTab("history")}>Lịch sử chỉ số</button>
      </div>

      {/* ── OVERVIEW ── */}
      {activeTab === "overview" && (
        <>
          {/* Stats row */}
          <div className="cb-stats-row" style={{ marginBottom: 24 }}>
            <div className="cb-stat-card">
              <div className="cb-stat-card__icon cb-stat-card__icon--blue">💧</div>
              <div className="cb-stat-card__label">Chỉ số hiện tại</div>
              <div className="cb-stat-card__value">{latest.value.toLocaleString()} m³</div>
              <div className="cb-stat-card__trend">Ghi ngày 08/04/2026</div>
            </div>
            <div className="cb-stat-card">
              <div className="cb-stat-card__icon cb-stat-card__icon--green">📊</div>
              <div className="cb-stat-card__label">Tiêu thụ tháng này</div>
              <div className="cb-stat-card__value">{latest.m3} m³</div>
              <div className={`cb-stat-card__trend ${trend <= 0 ? "cb-stat-card__trend--up" : "cb-stat-card__trend--down"}`}>
                {trend > 0 ? `↑ ${trend} m³ so tháng trước` : `↓ ${Math.abs(trend)} m³ so tháng trước`}
              </div>
            </div>
            <div className="cb-stat-card">
              <div className="cb-stat-card__icon cb-stat-card__icon--orange">📈</div>
              <div className="cb-stat-card__label">Trung bình 6 tháng</div>
              <div className="cb-stat-card__value">{avgConsump} m³</div>
              <div className="cb-stat-card__trend">Mỗi tháng</div>
            </div>
            <div className="cb-stat-card">
              <div className="cb-stat-card__icon cb-stat-card__icon--purple">🔋</div>
              <div className="cb-stat-card__label">Tổng tích lũy</div>
              <div className="cb-stat-card__value">{latest.value.toLocaleString()}</div>
              <div className="cb-stat-card__trend">m³ từ 03/2021</div>
            </div>
          </div>

          {/* Meter card + trend */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: 24, marginBottom: 24 }}>
            {/* Meter info */}
            <div className="cb-card">
              <div className="cb-card__body" style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 20 }}>
                <div style={{ position: "relative" }}>
                  <img src="/hero-meter.png" alt="Đồng hồ nước" style={{ width: "100%", maxWidth: 200, borderRadius: 16, objectFit: "cover" }} />
                </div>
                <MeterDial value={latest.value.toLocaleString()} unit="m³" label="Tổng tích lũy" />
                <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 10 }}>
                  {[
                    ["Loại đồng hồ", "Cơ học DN20mm"],
                    ["Số sêri",       "SN-00124-BD"],
                    ["Năm lắp đặt",   "03/2021"],
                    ["Kỳ kiểm định",  "03/2026 – 03/2031"],
                  ].map(([k, v]) => (
                    <div key={k} style={{ display: "flex", justifyContent: "space-between", fontSize: "0.875rem", padding: "6px 0", borderBottom: "1px solid #eef0f3" }}>
                      <span style={{ color: "#5b616e" }}>{k}</span>
                      <span style={{ fontWeight: 600 }}>{v}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Trend chart */}
            <div className="cb-card">
              <div className="cb-card__body">
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
                  <div style={{ fontWeight: 600, fontSize: "1rem", color: "#0a0b0d" }}>Xu hướng tiêu thụ</div>
                  <span className="cb-chip cb-chip--gray">6 tháng gần nhất</span>
                </div>
                <TrendChart data={METER_HISTORY} />
              </div>
            </div>
          </div>

          {/* Alerts */}
          <div className="cb-card">
            <div className="cb-card__body">
              <div style={{ fontWeight: 600, fontSize: "1rem", color: "#0a0b0d", marginBottom: 16 }}>Cảnh báo thông minh</div>
              <div style={{ display: "flex", gap: 12 }}>
                <div style={{ flex: 1, background: "#f0fdf4", border: "1px solid #bbf7d0", borderRadius: 12, padding: "14px 16px" }}>
                  <div style={{ fontWeight: 600, fontSize: "0.875rem", color: "#065f46", marginBottom: 4 }}>✓ Không phát hiện rò rỉ</div>
                  <div style={{ fontSize: "0.8125rem", color: "#047857" }}>Tiêu thụ đêm (22h–6h): 0.002 m³ — bình thường</div>
                </div>
                <div style={{ flex: 1, background: "#eff6ff", border: "1px solid #bfdbfe", borderRadius: 12, padding: "14px 16px" }}>
                  <div style={{ fontWeight: 600, fontSize: "0.875rem", color: "#1e40af", marginBottom: 4 }}>ℹ Tiêu thụ giảm</div>
                  <div style={{ fontSize: "0.8125rem", color: "#2563eb" }}>Tháng 4 giảm 8 m³ so tháng 3 — xu hướng tốt</div>
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      {/* ── HISTORY ── */}
      {activeTab === "history" && (
        <div className="cb-card">
          <div style={{ overflowX: "auto" }}>
            <table className="cb-table">
              <thead>
                <tr>
                  <th style={{ paddingLeft: 24 }}>Kỳ</th>
                  <th>Chỉ số (m³)</th>
                  <th>Tiêu thụ</th>
                  <th>So tháng trước</th>
                  <th>Nhân viên</th>
                </tr>
              </thead>
              <tbody>
                {METER_HISTORY.map((r, i) => {
                  const prevVal = METER_HISTORY[i + 1];
                  const diff = prevVal ? r.m3 - prevVal.m3 : null;
                  return (
                    <tr key={r.month}>
                      <td style={{ paddingLeft: 24, fontWeight: 600 }}>{r.month}</td>
                      <td style={{ fontFamily: "monospace", fontSize: "0.9375rem" }}>{r.value.toLocaleString()}</td>
                      <td style={{ fontWeight: 600, color: "#0052ff" }}>{r.m3} m³</td>
                      <td>
                        {diff !== null && (
                          <span style={{ color: diff > 0 ? "#dc2626" : "#05965a", fontWeight: 600 }}>
                            {diff > 0 ? `↑ +${diff}` : `↓ ${diff}`} m³
                          </span>
                        )}
                        {diff === null && <span style={{ color: "#5b616e" }}>—</span>}
                      </td>
                      <td style={{ color: "#5b616e" }}>NV. Tuấn Anh</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
