import {useEffect, useState} from 'react';
import {compareBookings, formatDate} from './bookingUtils.js';

/**
 * Read-only schedule screen for receptionists to inspect bookings by room.
 */
export default function RoomSchedule({refreshKey}) {
  const [rooms, setRooms] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [selectedRoomId, setSelectedRoomId] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError('');

    Promise.all([
      fetch('/api/rooms').then((response) => {
        if (!response.ok) throw new Error('Không tải được danh sách phòng');
        return response.json();
      }),
      fetch('/api/bookings').then((response) => {
        if (!response.ok) throw new Error('Không tải được lịch đặt phòng');
        return response.json();
      }),
    ])
      .then(([roomsData, bookingsData]) => {
        if (!active) return;
        const safeRooms = Array.isArray(roomsData) ? roomsData : [];
        const safeBookings = Array.isArray(bookingsData) ? bookingsData : [];
        setRooms(safeRooms);
        setBookings(safeBookings);
        setSelectedRoomId((prev) => {
          if (prev && safeRooms.some((room) => String(room.id) === String(prev))) {
            return prev;
          }
          return safeRooms.length > 0 ? String(safeRooms[0].id) : '';
        });
        setLoading(false);
      })
      .catch((err) => {
        if (!active) return;
        setError(err.message);
        setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [refreshKey]);

  if (loading) {
    return <p className="status-text">Đang tải lịch theo phòng...</p>;
  }

  if (error) {
    return <p className="error-text">{error}</p>;
  }

  if (rooms.length === 0) {
    return (
      <div className="empty-state">
        <p>Chưa có phòng họp nào.</p>
      </div>
    );
  }

  const selectedRoom = rooms.find((room) => String(room.id) === String(selectedRoomId));
  const roomBookings = bookings
    .filter(
      (booking) =>
        String(booking.roomId) === String(selectedRoomId) &&
        !booking.cancelledAt &&
        !booking.cancelled_at,
    )
    .sort(compareBookings);

  return (
    <section className="room-schedule" aria-label="Lịch theo phòng">
      <div className="room-filter-card">
        <label className="room-filter-label" htmlFor="room-schedule-select">
          Chọn phòng
          <select
            id="room-schedule-select"
            value={selectedRoomId}
            onChange={(event) => setSelectedRoomId(event.target.value)}
          >
            {rooms.map((room) => (
              <option key={room.id} value={String(room.id)}>
                {room.name}
              </option>
            ))}
          </select>
        </label>
        {selectedRoom && (
          <p className="room-schedule-meta">
            Sức chứa: {selectedRoom.capacity} người · {roomBookings.length} lịch đã đặt
          </p>
        )}
      </div>

      {roomBookings.length === 0 ? (
        <div className="empty-state">
          <p>Phòng này chưa có lịch đặt nào.</p>
        </div>
      ) : (
        <div className="booking-list">
          {roomBookings.map((booking) => (
            <article key={booking.id} className="booking-card">
              <div className="booking-card-main">
                <div className="booking-info">
                  <h2 className="booking-title">{booking.title}</h2>
                  <p className="booking-owner">Người đặt: {booking.owner}</p>
                  <p className="booking-time">
                    {formatDate(booking.date)} · {booking.startTime}–{booking.endTime}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
