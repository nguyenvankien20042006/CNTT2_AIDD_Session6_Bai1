import {useCallback, useEffect, useState} from 'react';
import {CURRENT_USER, formatDateVN} from './utils/date.js';

export default function MyBookingsView() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [feedback, setFeedback] = useState(null);
  const [confirmTarget, setConfirmTarget] = useState(null);
  const [cancelling, setCancelling] = useState(false);

  const loadBookings = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const response = await fetch(`/api/bookings?owner=${encodeURIComponent(CURRENT_USER)}`);
      if (!response.ok) throw new Error('Lỗi tải dữ liệu');
      const data = await response.json();
      setBookings(data);
    } catch {
      setError('Không thể tải danh sách lịch của tôi. Vui lòng thử lại.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadBookings();
  }, [loadBookings]);

  const handleConfirmCancel = async () => {
    if (!confirmTarget) return;
    setCancelling(true);
    setFeedback(null);
    try {
      const response = await fetch(`/api/bookings/${confirmTarget.id}/cancel`, {
        method: 'PATCH',
      });
      const result = await response.json();
      if (!response.ok) {
        setFeedback({type: 'error', text: result.error || 'Không thể hủy lịch đặt phòng.'});
        setConfirmTarget(null);
        return;
      }

      setBookings((prev) =>
        prev.map((item) =>
          item.id === confirmTarget.id
            ? result.booking || {...item, status: 'cancelled'}
            : item,
        ),
      );
      setFeedback({type: 'success', text: `Đã hủy lịch "${confirmTarget.title}".`});
      setConfirmTarget(null);
    } catch {
      setFeedback({type: 'error', text: 'Không thể kết nối máy chủ để hủy lịch.'});
      setConfirmTarget(null);
    } finally {
      setCancelling(false);
    }
  };

  return (
    <section>
      <h1 className="page-title">Lịch của tôi</h1>

      {feedback && (
        <p
          className={
            feedback.type === 'success'
              ? 'feedback feedback-success page-feedback'
              : 'feedback feedback-error page-feedback'
          }
          role="status"
        >
          {feedback.text}
        </p>
      )}

      {loading && <p className="status-text">Đang tải danh sách lịch của tôi...</p>}

      {!loading && error && (
        <div className="feedback feedback-error" role="alert">
          <span>{error}</span>
          <button type="button" className="btn-link" onClick={loadBookings}>
            Thử lại
          </button>
        </div>
      )}

      {!loading && !error && bookings.length === 0 && (
        <p className="status-text">Bạn chưa có lịch đặt phòng nào.</p>
      )}

      {!loading && !error && bookings.length > 0 && (
        <div className="cards-grid">
          {bookings.map((booking) => {
            const isCancelled = booking.status === 'cancelled';
            return (
              <article key={booking.id} className="card booking-item-card">
                <div className="card-body">
                  <h2 className="card-title">{booking.title}</h2>
                  <p className="card-meta">{booking.roomName}</p>
                  <p className="card-meta">
                    {formatDateVN(booking.date)} · {booking.startTime}–{booking.endTime}
                  </p>
                  <div className="badge-row">
                    <span
                      className={
                        isCancelled ? 'status-badge status-cancelled' : 'status-badge status-booked'
                      }
                    >
                      {isCancelled ? 'Đã hủy' : 'Đã đặt'}
                    </span>
                  </div>
                </div>

                {!isCancelled && (
                  <div className="card-actions">
                    <button
                      type="button"
                      className="btn-outline-danger"
                      onClick={() => setConfirmTarget(booking)}
                    >
                      Hủy lịch
                    </button>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}

      {confirmTarget && (
        <div className="modal-backdrop" role="presentation">
          <div
            className="modal-dialog card"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cancel-confirm-title"
          >
            <h2 id="cancel-confirm-title" className="modal-title">
              Xác nhận hủy lịch
            </h2>
            <p className="modal-message">
              Bạn có chắc chắn muốn hủy lịch "{confirmTarget.title}" tại {confirmTarget.roomName} (
              {formatDateVN(confirmTarget.date)} · {confirmTarget.startTime}–{confirmTarget.endTime})?
            </p>
            <div className="modal-actions">
              <button
                type="button"
                className="btn-secondary"
                disabled={cancelling}
                onClick={() => setConfirmTarget(null)}
              >
                Không
              </button>
              <button
                type="button"
                className="btn-primary"
                disabled={cancelling}
                onClick={handleConfirmCancel}
              >
                {cancelling ? 'Đang hủy...' : 'Xác nhận hủy'}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
