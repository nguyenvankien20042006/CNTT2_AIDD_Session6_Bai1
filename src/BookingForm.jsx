import {useEffect, useState} from 'react';
import {CURRENT_USER, DEFAULT_BOOKING_DATE} from './utils/date.js';

const createEmptyForm = (roomId = '1', date = DEFAULT_BOOKING_DATE) => ({
  roomId,
  owner: CURRENT_USER,
  title: '',
  date,
  startTime: '09:00',
  endTime: '10:00',
});

export default function BookingForm({prefill}) {
  const [rooms, setRooms] = useState([]);
  const [loadingRooms, setLoadingRooms] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState(() => createEmptyForm());
  const [message, setMessage] = useState(null);

  useEffect(() => {
    let cancelled = false;
    setLoadingRooms(true);
    fetch('/api/rooms')
      .then((response) => {
        if (!response.ok) throw new Error('Không thể tải danh sách phòng');
        return response.json();
      })
      .then((data) => {
        if (cancelled) return;
        setRooms(data);
        if (data.length > 0) {
          setForm((prev) => {
            const exists = data.some((room) => String(room.id) === String(prev.roomId));
            return exists ? prev : {...prev, roomId: String(data[0].id)};
          });
        }
      })
      .catch(() => {
        if (!cancelled) {
          setMessage({type: 'error', text: 'Không thể tải danh sách phòng họp.'});
        }
      })
      .finally(() => {
        if (!cancelled) setLoadingRooms(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!prefill) return;
    setForm((prev) => ({
      ...prev,
      roomId: String(prefill.roomId),
      date: prefill.date,
    }));
    setMessage(null);
  }, [prefill]);

  const field = (name) => ({
    value: form[name],
    onChange: (event) => setForm({...form, [name]: event.target.value}),
  });

  const submit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setMessage(null);
    try {
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: {'content-type': 'application/json'},
        body: JSON.stringify(form),
      });
      const result = await response.json();
      if (response.ok) {
        setMessage({type: 'success', text: 'Đã đặt phòng'});
        setForm((prev) => ({...prev, title: ''}));
      } else {
        setMessage({type: 'error', text: result.error || 'Không thể đặt phòng'});
      }
    } catch {
      setMessage({type: 'error', text: 'Không thể kết nối máy chủ để đặt phòng.'});
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section>
      <h1 className="page-title">Đặt phòng</h1>
      <div className="card booking-card">
        {loadingRooms && rooms.length === 0 ? (
          <p className="status-text">Đang tải danh sách phòng...</p>
        ) : (
          <form className="booking-form" onSubmit={submit}>
            <div className="form-field">
              <label htmlFor="booking-room">Phòng</label>
              <select id="booking-room" {...field('roomId')}>
                {rooms.map((room) => (
                  <option key={room.id} value={room.id}>
                    {room.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-field">
              <label htmlFor="booking-title">Nội dung</label>
              <input
                id="booking-title"
                type="text"
                placeholder="Nhập nội dung cuộc họp"
                {...field('title')}
              />
            </div>

            <div className="form-field">
              <label htmlFor="booking-date">Ngày</label>
              <input id="booking-date" type="date" {...field('date')} />
            </div>

            <div className="form-row">
              <div className="form-field">
                <label htmlFor="booking-start">Từ</label>
                <input id="booking-start" type="time" {...field('startTime')} />
              </div>

              <div className="form-field">
                <label htmlFor="booking-end">Đến</label>
                <input id="booking-end" type="time" {...field('endTime')} />
              </div>
            </div>

            <div className="form-actions">
              <button type="submit" className="btn-primary" disabled={submitting || rooms.length === 0}>
                {submitting ? 'Đang đặt phòng...' : 'Đặt phòng'}
              </button>
            </div>

            {message && (
              <p className={message.type === 'success' ? 'feedback feedback-success' : 'feedback feedback-error'} role="status">
                {message.text}
              </p>
            )}
          </form>
        )}
      </div>
    </section>
  );
}
