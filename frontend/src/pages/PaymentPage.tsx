import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useLanguage } from "../i18n/LanguageContext";
import "./PaymentPage.css";

type PayMethod = "momo" | "vnpay" | "bank" | null;
type Stage = "select" | "confirm" | "processing" | "success" | "failed";

const MOCK_BILLS = [
  { id: "B2026-03", month: "03/2026", amount: 691416 },
  { id: "B2026-01", month: "01/2026", amount: 607662 },
];

function formatVND(n: number) {
  return n.toLocaleString("vi-VN") + "đ";
}

export default function PaymentPage() {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [method, setMethod] = useState<PayMethod>(null);
  const [stage, setStage] = useState<Stage>("select");
  const [txnId] = useState("BWSE" + Date.now().toString().slice(-8));
  const total = MOCK_BILLS.reduce((s, b) => s + b.amount, 0);

  const handleConfirm = async () => {
    setStage("processing");
    await new Promise((r) => setTimeout(r, 2200));
    setStage("success");
  };

  const METHODS = [
    { id: "momo" as PayMethod, label: t.payment.method_momo, icon: "💜", color: "#ae2d68" },
    { id: "vnpay" as PayMethod, label: t.payment.method_vnpay, icon: "🔵", color: "#0071e3" },
    { id: "bank" as PayMethod, label: t.payment.method_bank, icon: "🏦", color: "#1d1d1f" },
  ];

  if (stage === "processing") {
    return (
      <main className="payment-page page-enter">
        <div className="payment-page__centered section section--dark">
          <div className="payment-processing">
            <div className="payment-processing__spinner" />
            <p className="text-subheading payment-processing__text">{t.payment.processing}</p>
          </div>
        </div>
      </main>
    );
  }

  if (stage === "success") {
    return (
      <main className="payment-page page-enter">
        <div className="payment-result section section--dark">
          <div className="payment-result__card">
            <div className="payment-result__icon payment-result__icon--success">✓</div>
            <h1 className="text-section-heading payment-result__title">{t.payment.success_title}</h1>
            <p className="text-body payment-result__sub">{t.payment.success_sub.replace("{txn}", txnId)}</p>
            <p className="text-caption payment-result__desc">{t.payment.success_desc}</p>
            <button className="btn btn-primary-blue payment-result__btn" onClick={() => navigate("/")}>
              {t.payment.success_btn}
            </button>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="payment-page page-enter">
      <div className="payment-hero section section--dark">
        <div className="container payment-hero__inner">
          <h1 className="text-display-hero payment-title">{t.payment.title}</h1>
          <p className="text-subheading payment-subtitle">{t.payment.subtitle}</p>
        </div>
      </div>

      <div className="payment-body section section--light">
        <div className="container payment-body__grid">
          {/* Left: Method selection */}
          <div className="payment-methods">
            <h2 className="text-tile-heading payment-methods__title">{t.payment.method_title}</h2>
            <div className="payment-methods__list">
              {METHODS.map((m) => (
                <button
                  key={m.id}
                  id={`payment-method-${m.id}`}
                  className={`payment-method-card${method === m.id ? " payment-method-card--active" : ""}`}
                  onClick={() => setMethod(m.id)}
                  aria-pressed={method === m.id}
                >
                  <span className="payment-method-card__icon">{m.icon}</span>
                  <span className="payment-method-card__label text-body-emphasis">{m.label}</span>
                  <div className="payment-method-card__check">
                    {method === m.id && <span>✓</span>}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Right: Summary */}
          <div className="payment-summary">
            <h2 className="text-tile-heading payment-summary__title">{t.payment.summary_title}</h2>

            <div className="payment-summary__card">
              <div className="payment-summary__bills">
                <p className="text-caption-bold payment-summary__label">{t.payment.summary_bills}</p>
                {MOCK_BILLS.map((b) => (
                  <div key={b.id} className="payment-summary__row">
                    <span className="text-caption">Hóa đơn {b.month}</span>
                    <span className="text-caption">{formatVND(b.amount)}</span>
                  </div>
                ))}
              </div>

              <div className="divider" />

              <div className="payment-summary__row payment-summary__row--fee">
                <span className="text-caption">{t.payment.summary_fee}</span>
                <span className="text-caption">0đ</span>
              </div>

              <div className="divider" />

              <div className="payment-summary__row payment-summary__row--total">
                <span className="text-body-emphasis">{t.payment.summary_total}</span>
                <span className="payment-summary__total-amount">{formatVND(total)}</span>
              </div>

              <button
                id="btn-confirm-payment"
                className="btn btn-primary-blue payment-confirm-btn"
                onClick={handleConfirm}
                disabled={!method}
              >
                {t.payment.btn_confirm}
              </button>

              {!method && (
                <p className="text-micro payment-method-hint">
                  Vui lòng chọn phương thức thanh toán
                </p>
              )}

              <button
                className="btn payment-cancel-btn text-link"
                onClick={() => navigate("/bill")}
              >
                {t.payment.btn_cancel}
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
