# S05 Bài 07 - Quy ước cho màn Lịch theo phòng

## 1. Bảng đối chiếu từng dòng quy ước trong `app/AGENTS.md` (11 dòng)

| STT | Quy ước trong `app/AGENTS.md` | Đạt / Không đạt | Đã bấm gì để kiểm | Bằng chứng |
|---|---|---|---|---|
| 1 | Màn mới thêm vào `.app-nav` (`src/main.jsx`), giữ nguyên hoạt động 3 màn cũ (`Phòng họp`, `Đặt phòng`, `Lịch của tôi`) | Đạt | Bấm đủ 4 tab trên `.app-nav`; vào `"Phòng họp"` bấm `"Đặt phòng này"` ở `Phòng Sen`, đặt lịch `"Họp sáng sớm"`, vào `"Lịch của tôi"` bấm `"Đổi giờ"` (`08:00–08:45`) và `"Hủy lịch"` → `"Chắc chắn hủy"` (`Demo cho khách`) | [evidence/01-room-schedule-sen.png](evidence/01-room-schedule-sen.png), [evidence/03-old-my-bookings.png](evidence/03-old-my-bookings.png) |
| 2 | Dữ liệu phòng và lịch lấy từ API (`/api/rooms`, `/api/bookings`), không hardcode | Đạt | Kiểm tra network log khi mở `"Lịch theo phòng"` đều gọi `GET /api/rooms` và `GET /api/bookings` (`200 OK`) và kiểm tra mã nguồn `RoomSchedule.jsx` | `app/src/RoomSchedule.jsx`, network log `200 OK` |
| 3 | Màn `"Lịch theo phòng"` có `<select>` chọn phòng theo `/api/rooms`, mặc định phòng đầu tiên và cập nhật ngay khi đổi phòng | Đạt | Bấm `"Lịch theo phòng"` thấy mặc định chọn `"Phòng Sen"` (`value="1"`); bấm đổi `<select>` sang `"Phòng Trúc"` (`value="2"`) và `"Phòng Mai"` (`value="3"`) thấy danh sách cập nhật ngay | [evidence/01-room-schedule-sen.png](evidence/01-room-schedule-sen.png), [evidence/02-room-schedule-truc.png](evidence/02-room-schedule-truc.png), [evidence/05-room-schedule-empty.png](evidence/05-room-schedule-empty.png) |
| 4 | Chỉ hiển thị lịch chưa hủy của đúng phòng đang chọn, sắp xếp tăng dần theo `date` rồi `startTime` | Đạt | Đặt `"Họp sáng sớm"` (08:00–08:45) ở `Phòng Sen` rồi quay lại `"Lịch theo phòng"` thấy xếp trước `"Họp nhóm tuần"` (09:00–10:00); hủy `"Demo cho khách"` ở `Phòng Mai` rồi chọn `Phòng Mai` không hiện lịch đã hủy | [evidence/04-room-schedule-sorted-refetch.png](evidence/04-room-schedule-sorted-refetch.png), [evidence/05-room-schedule-empty.png](evidence/05-room-schedule-empty.png) |
| 5 | Mỗi lịch nằm trong `.booking-card` thuộc `.booking-list` (không `<table>`), hiện rõ `title`, `owner`, `"Thứ Hai, 14/12"`, `"09:00–10:00"` | Đạt | Mở `"Lịch theo phòng"` xem `Phòng Sen` (`Họp nhóm tuần`, `Người đặt: Nam`, `Thứ Hai, 14/12 · 09:00–10:00`) và `Phòng Trúc` (`Phỏng vấn`, `Người đặt: Hà`, `Thứ Hai, 14/12 · 13:30–14:30`); 0 `<table>` | [evidence/01-room-schedule-sen.png](evidence/01-room-schedule-sen.png), [evidence/02-room-schedule-truc.png](evidence/02-room-schedule-truc.png) |
| 6 | Màn `"Lịch theo phòng"` chỉ để xem: không có nút sửa, đổi giờ, hủy hay đặt phòng | Đạt | Kiểm tra DOM trên cả trạng thái có lịch (`Phòng Sen`, `Phòng Trúc`) lẫn trạng thái rỗng (`Phòng Mai`): có 0 `<button>` trong `<section class="room-schedule">` | [evidence/01-room-schedule-sen.png](evidence/01-room-schedule-sen.png), [evidence/05-room-schedule-empty.png](evidence/05-room-schedule-empty.png) |
| 7 | Khi phòng đang chọn không có lịch nào, hiển thị `.empty-state` kèm lời nhắn | Đạt | Sau khi hủy `"Demo cho khách"`, đổi `<select>` sang `"Phòng Mai"` thấy `.empty-state` với `"Phòng này chưa có lịch đặt nào."` | [evidence/05-room-schedule-empty.png](evidence/05-room-schedule-empty.png) |
| 8 | Mỗi lần mở màn `"Lịch theo phòng"` tải lại dữ liệu từ API | Đạt | Sau khi thêm và đổi giờ `"Họp sáng sớm"`, hủy `"Demo cho khách"` ở các tab khác, bấm lại tab `"Lịch theo phòng"` thấy gửi mới `GET /api/rooms` + `GET /api/bookings` và cập nhật ngay | [evidence/04-room-schedule-sorted-refetch.png](evidence/04-room-schedule-sorted-refetch.png) |
| 9 | Chạy `npm run build` (exit 0), kiểm thử trên `http://localhost:5190`, tắt server chạy nền | Đạt | Chạy `npm run build` (`vite build` exit code 0), kiểm thử trực tiếp toàn bộ luồng trên `http://localhost:5190`, tắt 2 tiến trình nền | Build output & test logs |

## 2. Chạy dự án

```bash
cd app
npm install
npm run server
npm run dev
```

Mở trình duyệt tại `http://localhost:5190`.
