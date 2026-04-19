import { useState } from "react";

const PRICING_TIERS = [
  { type: "Sinh hoạt", tiers: [
    { from: 1, to: 10, price: 5_500 },
    { from: 11, to: 20, price: 9_200 },
    { from: 21, to: 30, price: 12_500 },
    { from: 31, to: null, price: 15_800 },
  ]},
  { type: "Kinh doanh", tiers: [{ from: 1, to: null, price: 18_000 }] },
  { type: "Công nghiệp", tiers: [{ from: 1, to: null, price: 14_100 }] },
  { type: "Hành chính", tiers: [{ from: 1, to: null, price: 12_200 }] },
];

const ENV_RATE = 10;
const VAT_RATE = 8;

export default function PricingPage() {
  const [activeType, setActiveType] = useState(0);
  const [testM3, setTestM3] = useState(20);

  const tiers = PRICING_TIERS[activeType].tiers;

  const calc = (m3: number) => {
    let rem = m3, total = 0;
    for (const t of tiers) {
      if (rem <= 0) break;
      const cap = t.to ? Math.min(rem, t.to - t.from + 1) : rem;
      total += cap * t.price;
      rem -= cap;
    }
    const env = Math.round(total * ENV_RATE / 100);
    const vat = Math.round((total + env) * VAT_RATE / 100);
    return { water: total, env, vat, grand: total + env + vat };
  };

  const result = calc(testM3);

  return (
    <div>
      <div className="page-header">
        <div className="page-header__inner">
          <div>
            <h1 className="page-header__title">Bảng giá & Biểu phí</h1>
            <p className="page-header__sub">Quản lý bảng giá nước theo loại khách hàng · Hiệu lực từ 01/01/2026</p>
          </div>
          <button className="btn btn-primary-gradient btn-sm">➕ Tạo bảng giá mới</button>
        </div>
      </div>

      <div style={{ padding: "var(--sp-24)" }}>
        {/* Config summary cards */}
        <div className="stats-grid-3" style={{ marginBottom: "var(--sp-24)" }}>
          <div className="stat-card">
            <div className="stat-card__icon stat-card__icon--blue">💧</div>
            <div className="stat-card__value">{PRICING_TIERS.length}</div>
            <div className="stat-card__label">Loại biểu giá đang áp dụng</div>
          </div>
          <div className="stat-card">
            <div className="stat-card__icon stat-card__icon--warn">🌱</div>
            <div className="stat-card__value">{ENV_RATE}%</div>
            <div className="stat-card__label">Phí bảo vệ môi trường</div>
          </div>
          <div className="stat-card">
            <div className="stat-card__icon stat-card__icon--teal">📊</div>
            <div className="stat-card__value">{VAT_RATE}%</div>
            <div className="stat-card__label">Thuế VAT áp dụng</div>
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "var(--sp-24)" }}>
          {/* Tier table */}
          <div className="card">
            <div style={{ padding: "0 var(--sp-20)", borderBottom: "1px solid var(--bsw-border)", display: "flex", gap: 0 }}>
              {PRICING_TIERS.map((p, i) => (
                <button key={i}
                  style={{ padding: "var(--sp-14) var(--sp-16)", border: "none", background: "transparent", cursor: "pointer",
                    fontWeight: activeType === i ? 700 : 500, fontSize: "var(--text-sm)",
                    color: activeType === i ? "var(--bsw-primary)" : "var(--bsw-text-secondary)",
                    borderBottom: activeType === i ? "2px solid var(--bsw-primary)" : "2px solid transparent",
                    fontFamily: "var(--font-primary)", transition: "all 0.15s"
                  }}
                  onClick={() => setActiveType(i)}
                >
                  {p.type}
                </button>
              ))}
            </div>
            <div className="card-body">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Bậc tiêu thụ (m³)</th>
                    <th>Đơn giá (đ/m³)</th>
                    <th>Thao tác</th>
                  </tr>
                </thead>
                <tbody>
                  {tiers.map((t, i) => (
                    <tr key={i}>
                      <td>{t.from} – {t.to ? t.to : "trở lên"}</td>
                      <td className="fw-700 text-primary">{t.price.toLocaleString("vi-VN")} đ</td>
                      <td><button className="btn btn-ghost btn-sm">Sửa</button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Calculator */}
          <div className="card">
            <div className="card-header"><h3>Mô phỏng tính tiền</h3></div>
            <div className="card-body">
              <div className="form-group" style={{ marginBottom: "var(--sp-20)" }}>
                <label className="form-label">Sản lượng tiêu thụ (m³): <strong style={{ color: "var(--bsw-primary)" }}>{testM3}</strong></label>
                <input type="range" min={1} max={100} value={testM3} onChange={e => setTestM3(+e.target.value)} style={{ width: "100%", accentColor: "var(--bsw-primary)" }} />
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "var(--sp-10)" }}>
                {[{ label: "Tiền nước", val: result.water }, { label: `Phí MT (${ENV_RATE}%)`, val: result.env }, { label: `VAT (${VAT_RATE}%)`, val: result.vat }]
                  .map((row, i) => (
                    <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "var(--sp-10) 0", borderBottom: "1px solid var(--bsw-border)" }}>
                      <span className="text-secondary">{row.label}</span>
                      <span className="fw-600">{row.val.toLocaleString("vi-VN")} đ</span>
                    </div>
                  ))}
                <div style={{ display: "flex", justifyContent: "space-between", paddingTop: "var(--sp-12)", fontSize: "var(--text-xl)", fontWeight: 800, color: "var(--bsw-primary-dark)" }}>
                  <span>Tổng cộng</span>
                  <span>{result.grand.toLocaleString("vi-VN")} đ</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
