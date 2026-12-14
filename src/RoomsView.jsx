import {useCallback, useEffect, useState} from 'react';
import {DEFAULT_VIEW_DATE, formatDateVN} from './utils/date.js';

export default function RoomsView({onQuickBook}) {
  const [selectedDate, setSelectedDate] = useState(DEFAULT_VIEW_DATE);
  const [rooms, setRooms] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadData = useCallback(async (date) => {
    setLoading(true);
    setError('');
    try {
      const [roomsResponse, bookingsResponse] = await Promise.all([
        fetch('/api/rooms'),
        fetch(`/api/bookings?date=${encodeURIComponent(date)}`),
      ]);
      if (!roomsResponse.ok || !bookingsResponse.ok) {
        throw new Error('Lỗi tải dữ liệu');
      }
      const [roomsData, bookingsData] = await Promise.all([
        roomsResponse.json(),
        bookingsResponse.json(),
      ]);
      setRooms(roomsData);
      setBookings(bookingsData);
    } catch {
      setError('Không thể tải thông tin phòng họp. Vui lòng thử lại.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData(selectedDate);
  }, [loadData, selectedDate]);

  const handleDateChange = (event) => {
    setSelectedDate(event.target.value || DEFAULT_VIEW_DATE);
  };

  const openNativePicker = (event) => {
    try {
      event.currentTarget.showPicker?.();
    } catch {
      // Ignore browsers that restrict showPicker()
    }
  };

  const bookingsByRoom = new Map();
  for (const booking of bookings) {
    const list = bookingsByRoom.get(booking.roomId) || [];
    list.push(booking);
    bookingsByRoom.set(booking.roomId, list);
  }

  return (
    <section>
      <h1 className="page-title">Phòng họp</h1>

      <div className="toolbar">
        <label className="date-chip">
          <span>Ngày: {formatDateVN(selectedDate)}</span>
          <input
            type="date"
            className="date-chip-input"
            aria-label="Chọn ngày xem lịch phòng"
            value={selectedDate}
            onChange={handleDateChange}
            onClick={openNativePicker}
          />
        </label>
      </div>

      {loading && <p className="status-text">Đang tải danh sách phòng họp...</p>}

      {!loading && error && (
        <div className="feedback feedback-error" role="alert">
          <span>{error}</span>
          <button type="button" className="btn-link" onClick={() => loadData(selectedDate)}>
            Thử lại
          </button>
        </div>
      )}

      {!loading && !error && rooms.length === 0 && (
        <p className="status-text">Hiện chưa có phòng họp nào.</p>
      )}

      {!loading && !error && rooms.length > 0 && (
        <div className="cards-grid">
          {rooms.map((room) => {
            const roomBookings = bookingsByRoom.get(room.id) || [];
            return (
              <article key={room.id} className="card room-card">
                <div className="card-body">
                  <h2 className="card-title">{room.name}</h2>
                  <p className="card-meta">Sức chứa: {room.capacity} người</p>
                  <div className="room-slots">
                    {roomBookings.length === 0 ? (
                      <p className="slot-empty">Còn trống cả ngày</p>
                    ) : (
                      roomBookings.map((booking) => (
                        <p key={booking.id} className="slot-booked">
                          {booking.startTime}–{booking.endTime} đã đặt
                        </p>
                      ))
                    )}
                  </div>
                </div>

                <div className="card-actions">
                  <button
                    type="button"
                    className="btn-primary"
                    onClick={() => onQuickBook(room.id, selectedDate)}
                  >
                    Đặt phòng này
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
