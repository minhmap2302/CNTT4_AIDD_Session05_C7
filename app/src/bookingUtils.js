const WEEKDAYS = ['Chủ Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];

/**
 * Format an ISO date string (YYYY-MM-DD) as "Thứ Hai, 14/12".
 */
export function formatDate(isoDate) {
  const [year, month, day] = isoDate.split('-').map(Number);
  const date = new Date(year, month - 1, day);
  const weekday = WEEKDAYS[date.getDay()];
  const dd = String(day).padStart(2, '0');
  const mm = String(month).padStart(2, '0');
  return `${weekday}, ${dd}/${mm}`;
}

/**
 * Compare two bookings chronologically by date then startTime.
 */
export function compareBookings(a, b) {
  return a.date.localeCompare(b.date) || a.startTime.localeCompare(b.startTime);
}
