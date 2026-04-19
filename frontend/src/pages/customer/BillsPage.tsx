import { useState } from "react";
import { useAuth } from "../../auth/AuthContext";

/* ══════════════════════════════════════════════════════════
   BillsPage — Coinbase-inspired fintech billing interface
   OCP: extend views via union type without modifying base
   ══════════════════════════════════════════════════════════ */

interface Bill {
  id: string; month: string; oldIdx: number; newIdx: number; m3: number;
  water: number; env: number; vat: number; total: number;
  due: string; status: "paid" | "unpaid" | "overdue";
}

const BILLS: Bill[] = [
  { id:"HD-04/26", month:"04/2026", oldIdx:1310, newIdx:1327, m3:17, water:117100, env:11710, vat:10305, total:139115, due:"10/05/2026", status:"unpaid" },
  { id:"HD-03/26", month:"03/2026", oldIdx:1285, newIdx:1310, m3:25, water:223500, env:22350, vat:19668, total:265518, due:"10/04/2026", status:"paid" },
  { id:"HD-02/26", month:"02/2026", oldIdx:1265, newIdx:1285, m3:20, water:148000, env:14800, vat:13024, total:175824, due:"10/03/2026", status:"paid" },
  { id:"HD-01/26", month:"01/2026", oldIdx:1243, newIdx:1265, m3:22, water:168200, env:16820, vat:14802, total:199822, due:"10/02/2026", status:"paid" },
  { id:"HD-12/25", month:"12/2025", oldIdx:1225, newIdx:1243, m3:18, water:124740, env:12474, vat:10977, total:148191, due:"10/01/2026", status:"paid" },
];

const fmt = (n: number) => n.toLocaleString("vi-VN") + " đ";
type View = "list" | "detail" | "pay";
type PayMethod = "momo" | "vnpay" | "bank";
type PayStep = "select" | "processing" | "success";

const PAY_METHODS: { key: PayMethod; icon: string; label: string; desc: string }[] = [
  { key: "momo",  icon: "💜", label: "Ví MoMo",           desc: "Miễn phí giao dịch" },
  { key: "vnpay", icon: "💙", label: "VNPAY QR",           desc: "30+ ngân hàng" },
  { key: "bank",  icon: "🏦", label: "Chuyển khoản",       desc: "Internet Banking" },
];

/* ── Sub: Bill status chip ─────────────────────────────── */
function BillStatusChip({ status }: { status: Bill["status"] }) {
  if (status === "paid")    return <span className="cb-chip cb-chip--green">✓ Đã TT</span>;
  if (status === "overdue") return <span className="cb-chip cb-chip--red">⚠ Quá hạn</span>;
  return <span className="cb-chip cb-chip--blue">⏳ Chưa TT</span>;
}

/* ── Sub: Bill Detail View ─────────────────────────────── */
function BillDetailView({ bill, onBack, onPay }: {
  bill: Bill;
  onBack: () => void;
  onPay: () => void;
}) {
  return (
    <div className="cb-card cb-fade-in" style={{ maxWidth: 520 }}>
      <div className="cb-card__body">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
          <h2 style={{ fontFamily: "var(--cb-font-display)", fontSize: "1.5rem", fontWeight: 400, color: "#0a0b0d" }}>
            Hóa đơn {bill.month}
          </h2>
          <button onClick={onBack} className="cb-btn cb-btn--ghost cb-btn--sm">← Quay lại</button>
        </div>

        {/* Meter info */}
        <div style={{ background: "#eef0f3", borderRadius: 16, padding: "16px 20px", marginBottom: 20 }}>
          {[
            ["Mã hóa đơn", bill.id],
            ["Chỉ số cũ", `${bill.oldIdx} m³`],
            ["Chỉ số mới", `${bill.newIdx} m³`],
            ["Sản lượng tiêu thụ", `${bill.m3} m³`],
          ].map(([l, v]) => (
            <div key={l} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: "1px solid rgba(91,97,110,0.12)", fontSize: "0.9375rem" }}>
              <span style={{ color: "#5b616e" }}>{l}</span>
              <span style={{ fontWeight: 600, color: "#0a0b0d" }}>{v}</span>
            </div>
          ))}
        </div>

        {/* Fee breakdown */}
        <div style={{ marginBottom: 20 }}>
          {[
            ["Tiền nước", bill.water],
            ["Phí bảo vệ môi trường (10%)", bill.env],
            ["Thuế VAT (8%)", bill.vat],
          ].map(([l, v]) => (
            <div key={String(l)} style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: "1px solid #eef0f3", fontSize: "0.9375rem" }}>
              <span style={{ color: "#5b616e" }}>{l as string}</span>
              <span>{fmt(v as number)}</span>
            </div>
          ))}
          <div style={{ display: "flex", justifyContent: "space-between", paddingTop: 16, borderTop: "2px solid #eef0f3", marginTop: 4 }}>
            <span style={{ fontWeight: 700, fontSize: "1rem" }}>Tổng cộng</span>
            <span style={{ fontFamily: "var(--cb-font-display)", fontSize: "1.5rem", fontWeight: 700, color: "#0052ff", letterSpacing: "-0.02em" }}>
              {fmt(bill.total)}
            </span>
          </div>
        </div>

        {bill.status !== "paid" && (
          <button className="cb-btn cb-btn--primary cb-btn--full" onClick={onPay}>
            Thanh toán hóa đơn này →
          </button>
        )}
        {bill.status === "paid" && (
          <div style={{ textAlign: "center", color: "#05965a", fontWeight: 600, fontSize: "0.9375rem" }}>
            ✓ Hóa đơn này đã được thanh toán
          </div>
        )}
      </div>
    </div>
  );
}

/* ── Sub: Payment View ─────────────────────────────────── */
function PaymentSelectView({ bills, totalPay, payMethod, onMethodChange, onConfirm, onCancel }: {
  bills: Bill[];
  totalPay: number;
  payMethod: PayMethod;
  onMethodChange: (m: PayMethod) => void;
  onConfirm: () => void;
  onCancel: () => void;
}) {
  if (bills.length === 0) return (
    <div className="cb-card">
      <div className="cb-empty">
        <div className="cb-empty__icon">📋</div>
        <div className="cb-empty__title">Chưa chọn hóa đơn</div>
        <div className="cb-empty__desc">Quay lại tab Danh sách để chọn hóa đơn cần thanh toán.</div>
        <button className="cb-btn cb-btn--primary cb-btn--sm" onClick={onCancel}>← Chọn hóa đơn</button>
      </div>
    </div>
  );

  return (
    <div style={{ maxWidth: 480 }}>
      {/* Summary card */}
      <div className="cb-card" style={{ marginBottom: 16 }}>
        <div className="cb-card__body">
          <div style={{ fontWeight: 600, fontSize: "1rem", marginBottom: 16, color: "#0a0b0d" }}>
            Xác nhận thanh toán
          </div>
          {bills.map(b => (
            <div key={b.id} style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: "1px solid #eef0f3", fontSize: "0.9375rem" }}>
              <span style={{ color: "#5b616e" }}>Tháng {b.month} · {b.m3} m³</span>
              <span style={{ fontWeight: 600 }}>{fmt(b.total)}</span>
            </div>
          ))}
          <div style={{ display: "flex", justifyContent: "space-between", paddingTop: 16, fontWeight: 700 }}>
            <span>Tổng cộng</span>
            <span style={{ color: "#0052ff", fontSize: "1.25rem" }}>{fmt(totalPay)}</span>
          </div>
        </div>
      </div>

      {/* Payment method */}
      <div className="cb-card">
        <div className="cb-card__body">
          <div style={{ fontWeight: 600, fontSize: "1rem", marginBottom: 16, color: "#0a0b0d" }}>
            Phương thức thanh toán
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {PAY_METHODS.map(m => (
              <button key={m.key} className={`cb-pay-method${payMethod === m.key ? " cb-pay-method--active" : ""}`}
                onClick={() => onMethodChange(m.key)}>
                <span style={{ fontSize: "1.3rem" }}>{m.icon}</span>
                <div style={{ flex: 1, textAlign: "left" }}>
                  <div style={{ fontWeight: 600, fontSize: "0.9375rem", color: "#0a0b0d" }}>{m.label}</div>
                  <div style={{ fontSize: "0.8125rem", color: "#5b616e" }}>{m.desc}</div>
                </div>
                <div className="cb-pay-method__check" />
              </button>
            ))}
          </div>
          <button className="cb-btn cb-btn--primary cb-btn--full" style={{ marginTop: 16 }} onClick={onConfirm}>
            Xác nhận · {fmt(totalPay)}
          </button>
          <button className="cb-btn cb-btn--ghost cb-btn--full" style={{ marginTop: 8 }} onClick={onCancel}>
            Hủy
          </button>
        </div>
      </div>
    </div>
  );
}

/* ── Main Component ──────────────────────────────────────── */
export default function BillsPage() {
  const { user } = useAuth();
  const [view, setView]         = useState<View>("list");
  const [detail, setDetail]     = useState<Bill | null>(null);
  const [selected, setSelected] = useState<string[]>([]);
  const [payMethod, setPayMethod] = useState<PayMethod>("momo");
  const [payStep, setPayStep]   = useState<PayStep>("select");

  const unpaid   = BILLS.filter(b => b.status !== "paid");
  const selBills = BILLS.filter(b => selected.includes(b.id));
  const totalPay = selBills.reduce((s, b) => s + b.total, 0);

  const toggleBill = (id: string) =>
    setSelected(p => p.includes(id) ? p.filter(x => x !== id) : [...p, id]);

  const handlePay = async () => {
    setPayStep("processing");
    await new Promise(r => setTimeout(r, 2000));
    setPayStep("success");
  };

  const goToPay = (billId?: string) => {
    if (billId) setSelected([billId]);
    setView("pay");
    setPayStep("select");
    setDetail(null);
  };

  return (
    <div className="customer-portal cb-page">
      {/* ── Page Header ── */}
      <div className="cb-page-header">
        <div>
          <h1 className="cb-page-header__title">Hóa đơn</h1>
          <p className="cb-page-header__sub">
            Mã KH: {user?.customerCode} · {unpaid.length > 0 ? `${unpaid.length} chưa thanh toán` : "Tất cả đã thanh toán ✓"}
          </p>
        </div>
        {view === "list" && !detail && unpaid.length > 0 && (
          <button className="cb-btn cb-btn--primary" onClick={() => goToPay()}>
            Thanh toán tất cả · {fmt(unpaid.reduce((s, b) => s + b.total, 0))}
          </button>
        )}
      </div>

      {/* ── Tabs ── */}
      <div className="cb-tabs" style={{ marginBottom: 24 }}>
        <button className={`cb-tab-btn${view === "list" ? " cb-tab-btn--active" : ""}`}
          onClick={() => { setView("list"); setDetail(null); }}>
          Danh sách
        </button>
        <button className={`cb-tab-btn${view === "pay" ? " cb-tab-btn--active" : ""}`}
          onClick={() => { setView("pay"); setPayStep("select"); }}>
          Thanh toán {selected.length > 0 ? `(${selected.length})` : ""}
        </button>
      </div>

      {/* ── LIST ── */}
      {view === "list" && !detail && (
        <div className="cb-card">
          {/* Banner if has unpaid */}
          {unpaid.length > 0 && (
            <div style={{ background: "rgba(0,82,255,0.05)", borderBottom: "1px solid rgba(0,82,255,0.12)", padding: "14px 24px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <span style={{ fontWeight: 600, fontSize: "0.9375rem", color: "#0052ff" }}>Bạn có {unpaid.length} hóa đơn chưa thanh toán</span>
                <span style={{ marginLeft: 12, fontSize: "0.875rem", color: "#5b616e" }}>Hạn: {unpaid[0].due}</span>
              </div>
              <button className="cb-btn cb-btn--primary cb-btn--sm"
                onClick={() => { setSelected(unpaid.map(b => b.id)); goToPay(); }}>
                Thanh toán ngay →
              </button>
            </div>
          )}

          <div style={{ overflowX: "auto" }}>
            <table className="cb-table">
              <thead>
                <tr>
                  <th style={{ paddingLeft: 24, width: 32 }}>
                    <input type="checkbox"
                      checked={selected.length === unpaid.length && unpaid.length > 0}
                      onChange={() => selected.length === unpaid.length ? setSelected([]) : setSelected(unpaid.map(b => b.id))} />
                  </th>
                  <th>Mã HĐ</th><th>Kỳ</th><th>m³</th><th>Tổng tiền</th><th>Hạn nộp</th><th>Trạng thái</th><th></th>
                </tr>
              </thead>
              <tbody>
                {BILLS.map(b => (
                  <tr key={b.id}>
                    <td style={{ paddingLeft: 24 }}>
                      {b.status !== "paid" && (
                        <input type="checkbox" checked={selected.includes(b.id)} onChange={() => toggleBill(b.id)} />
                      )}
                    </td>
                    <td style={{ fontWeight: 600, color: "#0052ff" }}>{b.id}</td>
                    <td style={{ fontWeight: 600 }}>{b.month}</td>
                    <td>{b.m3}</td>
                    <td style={{ fontWeight: 600 }}>{b.total.toLocaleString("vi-VN")} đ</td>
                    <td style={{ color: "#5b616e", fontSize: "0.875rem" }}>{b.due}</td>
                    <td><BillStatusChip status={b.status} /></td>
                    <td>
                      <div style={{ display: "flex", gap: 8 }}>
                        <button className="cb-btn cb-btn--ghost cb-btn--sm"
                          onClick={() => { setDetail(b); setView("list"); }}>Chi tiết</button>
                        {b.status !== "paid" && (
                          <button className="cb-btn cb-btn--primary cb-btn--sm" onClick={() => goToPay(b.id)}>
                            TT
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {selected.length > 0 && (
            <div style={{ padding: "14px 24px", background: "rgba(0,82,255,0.04)", borderTop: "1px solid rgba(0,82,255,0.10)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontSize: "0.9375rem" }}>
                {selected.length} hóa đơn · <strong style={{ color: "#0052ff" }}>{fmt(totalPay)}</strong>
              </span>
              <button className="cb-btn cb-btn--primary cb-btn--sm" onClick={() => goToPay()}>
                Thanh toán →
              </button>
            </div>
          )}
        </div>
      )}

      {/* ── DETAIL ── */}
      {view === "list" && detail && (
        <BillDetailView
          bill={detail}
          onBack={() => setDetail(null)}
          onPay={() => goToPay(detail.id)}
        />
      )}

      {/* ── PAY — SELECT ── */}
      {view === "pay" && payStep === "select" && (
        <PaymentSelectView
          bills={selBills}
          totalPay={totalPay}
          payMethod={payMethod}
          onMethodChange={setPayMethod}
          onConfirm={handlePay}
          onCancel={() => setView("list")}
        />
      )}

      {/* ── PAY — PROCESSING ── */}
      {view === "pay" && payStep === "processing" && (
        <div className="cb-card" style={{ maxWidth: 400, textAlign: "center", padding: "64px 24px" }}>
          <div className="cb-spinner" style={{ margin: "0 auto 24px" }} />
          <div style={{ fontWeight: 600, fontSize: "1rem", color: "#0a0b0d", marginBottom: 8 }}>Đang xử lý giao dịch...</div>
          <div style={{ fontSize: "0.875rem", color: "#5b616e" }}>Vui lòng không đóng trang</div>
        </div>
      )}

      {/* ── PAY — SUCCESS ── */}
      {view === "pay" && payStep === "success" && (
        <div className="cb-card cb-fade-in" style={{ maxWidth: 400, textAlign: "center" }}>
          <div className="cb-card__body--lg">
            <div style={{ width: 80, height: 80, borderRadius: "50%", background: "linear-gradient(135deg,#05965a,#00b449)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "2.5rem", margin: "0 auto 24px", color: "white" }}>✓</div>
            <h2 style={{ fontFamily: "var(--cb-font-display)", fontSize: "1.75rem", fontWeight: 400, color: "#0a0b0d", marginBottom: 8 }}>Thanh toán thành công</h2>
            <p style={{ color: "#5b616e", fontSize: "0.9375rem", marginBottom: 4 }}>
              Mã GD: <strong>TXN-{Date.now().toString(36).toUpperCase()}</strong>
            </p>
            <p style={{ color: "#0052ff", fontWeight: 700, fontSize: "1.25rem", marginBottom: 32 }}>{fmt(totalPay)}</p>
            <button className="cb-btn cb-btn--primary cb-btn--full"
              onClick={() => { setView("list"); setSelected([]); setPayStep("select"); }}>
              Về danh sách hóa đơn
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
