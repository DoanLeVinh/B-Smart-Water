import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useLanguage } from "../i18n/LanguageContext";
import "./BillPage.css";

type Step = "lookup" | "otp" | "bills" | "detail";

interface MockBill {
  id: string;
  month: string;
  oldIndex: number;
  newIndex: number;
  consumption: number;
  totalWater: number;
  envFee: number;
  vat: number;
  grandTotal: number;
  dueDate: string;
  status: "paid" | "unpaid" | "overdue";
}

const MOCK_BILLS: MockBill[] = [
  {
    id: "B2026-03",
    month: "03/2026",
    oldIndex: 1250,
    newIndex: 1310,
    consumption: 60,
    totalWater: 582000,
    envFee: 58200,
    vat: 51216,
    grandTotal: 691416,
    dueDate: "10/04/2026",
    status: "unpaid",
  },
  {
    id: "B2026-02",
    month: "02/2026",
    oldIndex: 1195,
    newIndex: 1250,
    consumption: 55,
    totalWater: 511500,
    envFee: 51150,
    vat: 45012,
    grandTotal: 607662,
    dueDate: "10/03/2026",
    status: "paid",
  },
  {
    id: "B2026-01",
    month: "01/2026",
    oldIndex: 1140,
    newIndex: 1195,
    consumption: 55,
    totalWater: 511500,
    envFee: 51150,
    vat: 45012,
    grandTotal: 607662,
    dueDate: "10/02/2026",
    status: "overdue",
  },
];

function formatVND(n: number) {
  return n.toLocaleString("vi-VN") + "đ";
}

export default function BillPage() {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [step, setStep] = useState<Step>("lookup");
  const [code, setCode] = useState("");
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [selectedBill, setSelectedBill] = useState<MockBill | null>(null);
  const [otpAttempts, setOtpAttempts] = useState(0);

  const handleLookup = async () => {
    if (!code.trim()) return;
    setLoading(true);
    setError("");
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    if (code.trim().toUpperCase() === "WRONG") {
      setError(t.bill.error_not_found);
    } else {
      setStep("otp");
    }
  };

  const handleOtp = async () => {
    if (otp.length !== 6) return;
    setLoading(true);
    await new Promise((r) => setTimeout(r, 900));
    setLoading(false);
    if (otp === "123456") {
      setStep("bills");
      setError("");
    } else {
      const attempts = otpAttempts + 1;
      setOtpAttempts(attempts);
      if (attempts >= 3) {
        setError(t.bill.error_locked);
      } else {
        setError(t.bill.error_otp.replace("{n}", String(3 - attempts)));
      }
    }
  };

  const statusClass: Record<string, string> = {
    paid: "badge--paid",
    unpaid: "badge--unpaid",
    overdue: "badge--overdue",
  };

  const statusLabel: Record<string, string> = {
    paid: t.bill.status_paid,
    unpaid: t.bill.status_unpaid,
    overdue: t.bill.status_overdue,
  };

  return (
    <main className="bill-page page-enter">
      <div className="bill-page__hero section section--dark">
        <div className="container bill-page__hero-inner">
          <h1 className="text-display-hero bill-page__title">{t.bill.title}</h1>
          <p className="text-subheading bill-page__subtitle">{t.bill.subtitle}</p>
        </div>
      </div>

      <div className="bill-page__body section section--light">
        <div className="container">
          {/* Step indicator */}
          <div className="steps bill-steps">
            {["lookup", "otp", "bills"].map((s, i) => (
              <div key={s} className="step" aria-current={step === s ? "step" : undefined}>
                <div className={`step__dot ${step === s ? "step__dot--active" : i < ["lookup","otp","bills"].indexOf(step) ? "step__dot--done" : ""}`}>
                  {i < ["lookup","otp","bills"].indexOf(step) ? "✓" : i + 1}
                </div>
                {i < 2 && <div className={`step__line ${i < ["lookup","otp","bills"].indexOf(step) ? "step__line--done" : ""}`} />}
              </div>
            ))}
          </div>

          {/* STEP 1: Lookup */}
          {step === "lookup" && (
            <div className="bill-card">
              <div className="form-group">
                <label htmlFor="customer-code" className="form-label">
                  {t.bill.label_code}
                </label>
                <input
                  id="customer-code"
                  type="text"
                  className="form-input"
                  placeholder={t.bill.placeholder_code}
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleLookup()}
                  autoComplete="off"
                />
              </div>
              {error && <p className="bill-error text-caption">{error}</p>}
              <button
                id="btn-lookup"
                className="btn btn-primary-blue bill-btn"
                onClick={handleLookup}
                disabled={loading || !code.trim()}
              >
                {loading ? (
                  <><span className="spinner" /> {t.bill.btn_loading}</>
                ) : t.bill.btn_lookup}
              </button>
              <p className="bill-hint text-micro">
                💡 {t.bill.placeholder_code}
              </p>
            </div>
          )}

          {/* STEP 2: OTP */}
          {step === "otp" && (
            <div className="bill-card">
              <h2 className="text-section-heading bill-card__title">{t.bill.otp_title}</h2>
              <p className="text-body bill-card__sub">{t.bill.otp_sub}</p>
              <div className="form-group">
                <label htmlFor="otp-input" className="form-label">{t.bill.label_otp}</label>
                <input
                  id="otp-input"
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  className="form-input bill-otp-input"
                  placeholder={t.bill.placeholder_otp}
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
                  onKeyDown={(e) => e.key === "Enter" && handleOtp()}
                />
              </div>
              {error && <p className="bill-error text-caption">{error}</p>}
              <div className="bill-otp-actions">
                <button
                  id="btn-verify-otp"
                  className="btn btn-primary-blue bill-btn"
                  onClick={handleOtp}
                  disabled={loading || otp.length !== 6}
                >
                  {loading ? <><span className="spinner" /> {t.common.loading}</> : t.bill.btn_verify}
                </button>
                <button className="btn bill-resend" onClick={() => setOtp("")}>
                  {t.bill.btn_resend}
                </button>
              </div>
              <p className="bill-hint text-micro">💡 Demo: nhập OTP <strong>123456</strong></p>
            </div>
          )}

          {/* STEP 3: Bills List */}
          {step === "bills" && !selectedBill && (
            <div className="bill-list-wrap">
              <h2 className="text-section-heading bill-list__title">{t.bill.bills_title}</h2>
              <div className="bill-table-wrap">
                <table className="bill-table" role="table" aria-label="Danh sách hoá đơn">
                  <thead>
                    <tr>
                      <th>{t.bill.col_month}</th>
                      <th>{t.bill.col_consumption}</th>
                      <th>{t.bill.col_total}</th>
                      <th>{t.bill.col_due}</th>
                      <th>{t.bill.col_status}</th>
                      <th>{t.bill.col_action}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {MOCK_BILLS.map((bill) => (
                      <tr key={bill.id}>
                        <td className="text-body-emphasis">{bill.month}</td>
                        <td>{bill.consumption} {t.bill.m3}</td>
                        <td className="text-body-emphasis">{formatVND(bill.grandTotal)}</td>
                        <td className="text-caption">{bill.dueDate}</td>
                        <td>
                          <span className={`badge ${statusClass[bill.status]}`}>
                            {statusLabel[bill.status]}
                          </span>
                        </td>
                        <td>
                          <div className="bill-table__actions">
                            <button
                              className="bill-table__btn bill-table__btn--detail"
                              onClick={() => setSelectedBill(bill)}
                            >
                              {t.bill.btn_detail}
                            </button>
                            {bill.status !== "paid" && (
                              <button
                                className="btn btn-primary-blue bill-table__pay"
                                onClick={() => navigate("/payment")}
                              >
                                {t.bill.btn_pay}
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* STEP 4: Bill Detail */}
          {step === "bills" && selectedBill && (
            <div className="bill-card">
              <button className="bill-back text-link" onClick={() => setSelectedBill(null)}>
                ← {t.common.back}
              </button>
              <h2 className="text-section-heading">{t.bill.detail_title}</h2>
              <p className="text-caption bill-detail-period">Kỳ: {selectedBill.month}</p>

              <div className="bill-detail-grid">
                <div className="bill-detail-row">
                  <span className="text-caption">{t.bill.detail_old_index}</span>
                  <span className="text-body-emphasis">{selectedBill.oldIndex}</span>
                </div>
                <div className="bill-detail-row">
                  <span className="text-caption">{t.bill.detail_new_index}</span>
                  <span className="text-body-emphasis">{selectedBill.newIndex}</span>
                </div>
                <div className="bill-detail-row">
                  <span className="text-caption">{t.bill.detail_consumption}</span>
                  <span className="text-body-emphasis">{selectedBill.consumption} {t.bill.m3}</span>
                </div>
                <div className="divider" />
                <div className="bill-detail-row">
                  <span className="text-caption">{t.bill.detail_water}</span>
                  <span className="text-body">{formatVND(selectedBill.totalWater)}</span>
                </div>
                <div className="bill-detail-row">
                  <span className="text-caption">{t.bill.detail_env_fee}</span>
                  <span className="text-body">{formatVND(selectedBill.envFee)}</span>
                </div>
                <div className="bill-detail-row">
                  <span className="text-caption">{t.bill.detail_vat}</span>
                  <span className="text-body">{formatVND(selectedBill.vat)}</span>
                </div>
                <div className="divider" />
                <div className="bill-detail-row bill-detail-row--total">
                  <span className="text-body-emphasis">{t.bill.detail_total}</span>
                  <span className="bill-total-amount">{formatVND(selectedBill.grandTotal)}</span>
                </div>
                <div className="bill-detail-row">
                  <span className="text-caption">{t.bill.detail_due}</span>
                  <span className={`badge ${statusClass[selectedBill.status]}`}>
                    {selectedBill.dueDate}
                  </span>
                </div>
              </div>

              {selectedBill.status !== "paid" && (
                <button
                  className="btn btn-primary-blue bill-btn"
                  onClick={() => navigate("/payment")}
                >
                  {t.bill.btn_pay}
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
