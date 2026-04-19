import { useState } from "react";

export default function SyncPage() {
  const [syncing, setSyncing] = useState(false);
  const [synced, setSynced] = useState(false);
  const pending = 3;

  const handleSync = async () => {
    setSyncing(true);
    await new Promise(r => setTimeout(r, 2000));
    setSyncing(false);
    setSynced(true);
  };

  return (
    <div>
      <div className="page-header">
        <div className="page-header__inner">
          <div>
            <h1 className="page-header__title">Đồng bộ Dữ liệu</h1>
            <p className="page-header__sub">Tải lên chỉ số đã ghi khi có kết nối Internet</p>
          </div>
        </div>
      </div>

      <div style={{ padding: "var(--sp-24)", maxWidth: 600 }}>
        <div className="stats-grid-3" style={{ marginBottom: "var(--sp-24)" }}>
          <div className="stat-card">
            <div className="stat-card__icon stat-card__icon--warn">⏳</div>
            <div className="stat-card__value">{synced ? 0 : pending}</div>
            <div className="stat-card__label">Bản ghi chờ đồng bộ</div>
          </div>
          <div className="stat-card">
            <div className="stat-card__icon stat-card__icon--green">✅</div>
            <div className="stat-card__value">{synced ? pending : 0}</div>
            <div className="stat-card__label">Đã đồng bộ hôm nay</div>
          </div>
          <div className="stat-card">
            <div className="stat-card__icon stat-card__icon--blue">📶</div>
            <div className="stat-card__value">Online</div>
            <div className="stat-card__label">Trạng thái kết nối</div>
          </div>
        </div>

        <div className="card">
          <div className="card-header"><h3>Đồng bộ dữ liệu lên máy chủ</h3></div>
          <div className="card-body" style={{ textAlign: "center", padding: "var(--sp-48)" }}>
            {synced ? (
              <>
                <div style={{ fontSize: "4rem", marginBottom: "var(--sp-16)" }}>🎉</div>
                <h3 style={{ color: "var(--bsw-success)", marginBottom: "var(--sp-8)" }}>Đồng bộ thành công!</h3>
                <p className="text-secondary">{pending} bản ghi đã được tải lên máy chủ an toàn.</p>
              </>
            ) : (
              <>
                <div style={{ fontSize: "3rem", marginBottom: "var(--sp-16)" }}>☁️</div>
                <p className="text-secondary" style={{ marginBottom: "var(--sp-24)" }}>
                  Có <strong>{pending}</strong> bản ghi đang chờ đồng bộ.
                </p>
                <button className="btn btn-primary-gradient btn-lg" onClick={handleSync} disabled={syncing}>
                  {syncing ? <><span className="spinner spinner--white"></span> Đang đồng bộ...</> : "🔄 Đồng bộ ngay"}
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
