import { useState, useRef } from "react";
import { useLanguage } from "../i18n/LanguageContext";
import "./SupportPage.css";

type TicketType = "leak" | "billing" | "pressure" | "other";
type Stage = "form" | "success";

const SLA_MAP: Record<TicketType, string> = {
  leak: "sla_leak",
  billing: "sla_billing",
  pressure: "sla_pressure",
  other: "sla_other",
};

const TICKET_COLORS: Record<TicketType, string> = {
  leak: "#ff3b30",
  billing: "#0071e3",
  pressure: "#ff9500",
  other: "#8e8e93",
};

export default function SupportPage() {
  const { t } = useLanguage();
  const [stage, setStage] = useState<Stage>("form");
  const [ticketType, setTicketType] = useState<TicketType>("leak");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [desc, setDesc] = useState("");
  const [photos, setPhotos] = useState<File[]>([]);
  const [gpsOk, setGpsOk] = useState(false);
  const [gpsLoading, setGpsLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState("");
  const [ticketId] = useState("TK" + Math.floor(10000 + Math.random() * 90000));
  const photoRef = useRef<HTMLInputElement>(null);

  const ticketTypes: { key: TicketType }[] = [
    { key: "leak" },
    { key: "billing" },
    { key: "pressure" },
    { key: "other" },
  ];

  const handleGPS = () => {
    setGpsLoading(true);
    navigator.geolocation?.getCurrentPosition(
      () => { setGpsOk(true); setGpsLoading(false); },
      () => { setGpsLoading(false); }
    );
    setTimeout(() => { setGpsOk(true); setGpsLoading(false); }, 1500);
  };

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []).slice(0, 3);
    setPhotos(files);
  };

  const handleSubmit = async () => {
    if (!name || !phone || !desc) {
      setFormError(t.support.required);
      return;
    }
    setFormError("");
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 1600));
    setSubmitting(false);
    setStage("success");
  };

  if (stage === "success") {
    return (
      <main className="support-page page-enter">
        <div className="support-result section section--dark">
          <div className="support-result__card">
            <div className="support-result__icon" style={{ backgroundColor: TICKET_COLORS[ticketType] }}>
              ✓
            </div>
            <h1 className="text-section-heading support-result__title">{t.support.success_title}</h1>
            <p className="text-body-emphasis support-result__id">
              {t.support.success_sub.replace("{id}", ticketId)}
            </p>
            <p className="text-body support-result__desc">{t.support.success_desc}</p>
            <button
              className="btn btn-primary-blue support-result__btn"
              onClick={() => { setStage("form"); setName(""); setPhone(""); setDesc(""); setPhotos([]); }}
            >
              {t.support.success_btn}
            </button>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="support-page page-enter">
      {/* Hero */}
      <div className="support-hero section section--dark">
        <div className="container support-hero__inner">
          <h1 className="text-display-hero support-hero__title">{t.support.title}</h1>
          <p className="text-subheading support-hero__sub">{t.support.subtitle}</p>
        </div>
      </div>

      <div className="support-body section section--light">
        <div className="container support-body__grid">

          {/* Form column */}
          <div className="support-form-wrap">
            {/* Ticket Type */}
            <div className="support-type-grid">
              {ticketTypes.map(({ key }) => (
                <button
                  key={key}
                  id={`ticket-type-${key}`}
                  className={`support-type-btn${ticketType === key ? " support-type-btn--active" : ""}`}
                  style={{ "--type-color": TICKET_COLORS[key] } as React.CSSProperties}
                  onClick={() => setTicketType(key)}
                  aria-pressed={ticketType === key}
                >
                  <span className="support-type-btn__label">{t.support.types[key]}</span>
                  <span className="support-type-btn__sla text-micro">
                    {t.support[SLA_MAP[key] as keyof typeof t.support] as string}
                  </span>
                </button>
              ))}
            </div>

            {/* Form */}
            <div className="support-form card card--white">
              <div className="form-group">
                <label htmlFor="support-name" className="form-label">{t.support.label_name} <span className="text-micro" style={{color:"#c62828"}}>*</span></label>
                <input id="support-name" className="form-input" type="text" placeholder={t.support.placeholder_name}
                  value={name} onChange={e => setName(e.target.value)} />
              </div>

              <div className="form-group">
                <label htmlFor="support-phone" className="form-label">{t.support.label_phone} <span className="text-micro" style={{color:"#c62828"}}>*</span></label>
                <input id="support-phone" className="form-input" type="tel" placeholder={t.support.placeholder_phone}
                  value={phone} onChange={e => setPhone(e.target.value)} />
              </div>

              <div className="form-group">
                <label htmlFor="support-address" className="form-label">{t.support.label_address}</label>
                <div className="support-address-row">
                  <input id="support-address" className="form-input" type="text" placeholder={t.support.placeholder_address}
                    value={address} onChange={e => setAddress(e.target.value)} />
                  <button
                    id="btn-get-gps"
                    className={`btn support-gps-btn${gpsOk ? " support-gps-btn--ok" : ""}`}
                    onClick={handleGPS}
                    disabled={gpsLoading}
                  >
                    {gpsLoading ? <span className="spinner" /> : gpsOk ? "📍 " + t.support.btn_gps_ok : "📍 " + t.support.btn_get_gps}
                  </button>
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="support-desc" className="form-label">{t.support.label_desc} <span className="text-micro" style={{color:"#c62828"}}>*</span></label>
                <textarea id="support-desc" className="form-input form-textarea" placeholder={t.support.placeholder_desc}
                  value={desc} onChange={e => setDesc(e.target.value)} />
              </div>

              {/* Photo upload */}
              <div className="form-group">
                <label className="form-label">{t.support.label_photos}</label>
                <div
                  className="support-upload-area"
                  onClick={() => photoRef.current?.click()}
                  onKeyDown={(e) => e.key === "Enter" && photoRef.current?.click()}
                  role="button"
                  tabIndex={0}
                  aria-label={t.support.upload_hint}
                >
                  {photos.length > 0 ? (
                    <div className="support-photos-preview">
                      {photos.map((f, i) => (
                        <div key={i} className="support-photo-chip text-micro">
                          📷 {f.name.slice(0, 18)}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-caption support-upload-hint">{t.support.upload_hint}</p>
                  )}
                </div>
                <input ref={photoRef} type="file" multiple accept="image/*" className="support-file-input"
                  onChange={handlePhotoChange} />
              </div>

              {formError && <p className="bill-error text-caption">{formError}</p>}

              <button
                id="btn-submit-ticket"
                className="btn btn-primary-blue support-submit-btn"
                onClick={handleSubmit}
                disabled={submitting}
              >
                {submitting ? <><span className="spinner" /> {t.support.btn_submitting}</> : t.support.btn_submit}
              </button>
            </div>
          </div>

          {/* Right: Track ticket */}
          <div className="support-track">
            <div className="support-track__card card card--white">
              <h2 className="text-tile-heading support-track__title">{t.support.track_title}</h2>
              <div className="form-group">
                <input
                  id="track-ticket"
                  className="form-input"
                  type="text"
                  placeholder={t.support.track_placeholder}
                />
              </div>
              <button id="btn-track-ticket" className="btn btn-primary-dark support-track__btn">
                {t.support.track_btn}
              </button>
            </div>

            {/* SLA info cards */}
            <div className="support-sla-list">
              {(["leak","billing","pressure","other"] as TicketType[]).map(key => (
                <div key={key} className="support-sla-item" style={{ borderLeftColor: TICKET_COLORS[key] }}>
                  <span className="text-caption-bold support-sla-item__type">{t.support.types[key]}</span>
                  <span className="text-micro support-sla-item__sla">
                    {t.support[SLA_MAP[key] as keyof typeof t.support] as string}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </main>
  );
}
