# Quy ước dự án

- Màn mới thêm vào thanh điều hướng `.app-nav` (`src/main.jsx`), giữ nguyên hoạt động của 3 màn cũ (`Phòng họp`, `Đặt phòng`, `Lịch của tôi`).
- Dữ liệu phòng và lịch lấy từ API (`/api/rooms`, `/api/bookings`), không hardcode dữ liệu mẫu.
- Màn `"Lịch theo phòng"` có `<select>` chọn phòng theo danh sách `/api/rooms`, mặc định chọn phòng đầu tiên và cập nhật ngay khi đổi phòng.
- Chỉ hiển thị lịch chưa hủy của đúng phòng đang chọn, sắp xếp tăng dần theo `date` rồi `startTime`.
- Mỗi lịch đặt nằm trong `.booking-card` thuộc `.booking-list` (không dùng `<table>`), hiển thị rõ nội dung (`title`), người đặt (`owner`), ngày dạng `"Thứ Hai, 14/12"` và giờ dạng `"09:00–10:00"`.
- Màn `"Lịch theo phòng"` chỉ để xem: không có nút sửa, đổi giờ, hủy lịch hay đặt phòng trong thẻ hoặc khi trống.
- Khi phòng đang chọn không có lịch nào, hiển thị `.empty-state` kèm lời nhắn thông báo chưa có lịch.
- Mỗi lần mở màn `"Lịch theo phòng"` phải tải lại dữ liệu từ API để cập nhật thay đổi từ các màn khác.
- Trước khi hoàn thành phải chạy `npm run build` thành công (exit code 0), kiểm thử trên `http://localhost:5190`, và tắt các tiến trình server chạy nền.
