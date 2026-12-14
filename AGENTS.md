# AGENTS.md — Quy ước dự án Đặt phòng họp

Tài liệu này tổng hợp các quyết định sản phẩm và thiết kế cần triển khai (tham khảo bố cục trong `docs/design/rooms.png` và `docs/design/my-bookings.png`). Mọi quy ước dưới đây đều phải kiểm chứng được trực tiếp trên giao diện web.

## Các quyết định cần thực hiện

1. **Điều hướng 3 màn hình và không có đăng nhập:** Thanh header trên cùng hiển thị tên ứng dụng `Đặt phòng họp` bên trái cùng 3 mục chuyển màn `Đặt phòng`, `Phòng họp`, `Lịch của tôi` (giữ nguyên chức năng đặt phòng ở màn `Đặt phòng`). Ứng dụng dùng cố định cho một người dùng thử là `Nam`, không có màn hình đăng nhập hay bộ chuyển đổi người dùng.
2. **Màu thương hiệu `#b3121b`:** Dùng màu `#b3121b` cho tiêu đề `Đặt phòng họp` ở header, chữ và gạch chân dưới của tab đang chọn, nền nút hành động chính (`Đặt phòng`, `Đặt phòng này`) với chữ trắng, và chữ cùng viền của nút `Hủy lịch`.
3. **Trình bày bằng thẻ trên mọi màn hình (không dùng bảng):** Danh sách ở `Phòng họp`, `Lịch của tôi` và biểu mẫu `Đặt phòng` đều trình bày bằng thẻ (`card`), không dùng phần tử `<table>`, tự xuống hàng gọn gàng và đọc được trên màn hình điện thoại.
4. **Định dạng ngày `DD/MM/YYYY` trên giao diện:** Mọi ngày hiển thị cho người dùng (nhãn `Ngày: 14/12/2026` trên `Phòng họp`, ngày trên thẻ `Lịch của tôi`, và hiển thị ngày đang chọn trên màn `Đặt phòng`) phải hiển thị dạng `DD/MM/YYYY` (không hiển thị thô `YYYY-MM-DD` hay `MM/DD/YYYY` của `<input type="date">` mặc định), trong khi dữ liệu gửi/nhận ở API và SQLite vẫn giữ `YYYY-MM-DD`.
5. **Màn `Phòng họp` chỉ xem, không quản lý phòng:** Hiển thị các thẻ phòng từ API gồm tên phòng và `Sức chứa: X người`; không có nút hay luồng thêm, sửa, xóa phòng trên web hoặc API.
6. **Hiển thị lịch đặt theo ngày trên `Phòng họp`:** Có bộ chọn ngày mặc định `14/12/2026` (hiển thị dạng `Ngày: DD/MM/YYYY`). Mỗi thẻ phòng liệt kê các khung giờ `HH:MM–HH:MM đã đặt` của mọi người trong ngày đó (không tính lịch đã hủy), hoặc hiển thị `Còn trống cả ngày` nếu chưa có lịch hiệu lực.
7. **Đặt nhanh từ thẻ phòng:** Bấm nút `Đặt phòng này` trên một thẻ ở `Phòng họp` sẽ chuyển sang màn `Đặt phòng` với phòng đó và ngày đang xem được điền sẵn.
8. **Màn `Lịch của tôi` chỉ hiện lịch của `Nam`, không chép dữ liệu giả trong mockup:** Chỉ hiển thị các lịch có người đặt là `Nam` từ dữ liệu thật; không hiển thị lịch của người khác (như `Phỏng vấn` của Hà) và không chép dữ liệu giả từ ảnh thiết kế (như `Ôn tập sprint`) vào app.
9. **Nội dung thẻ và trạng thái trên `Lịch của tôi`:** Mỗi thẻ hiển thị tiêu đề cuộc họp, tên phòng, `DD/MM/YYYY · HH:MM–HH:MM` và huy hiệu trạng thái `Đã đặt` (nền xanh lá nhạt) hoặc `Đã hủy` (nền xám nhạt); chỉ thẻ `Đã đặt` mới có nút `Hủy lịch`.
10. **Xác nhận trước khi hủy và không xóa dòng:** Bấm `Hủy lịch` phải hiện bước hỏi xác nhận bằng tiếng Việt trước khi thực hiện. Nếu người dùng hủy xác nhận thì giữ nguyên `Đã đặt`; nếu đồng ý thì đổi trạng thái thành `Đã hủy` và giữ nguyên thẻ trong danh sách (tải lại trang vẫn còn).
11. **Lịch `Đã hủy` không chặn đặt trùng giờ:** Sau khi một lịch chuyển sang `Đã hủy`, khung giờ đó không còn hiện là `đã đặt` ở `Phòng họp` và có thể đặt lại phòng đó vào cùng ngày, cùng khung giờ trên màn `Đặt phòng`.
12. **Mọi thông báo mới đều bằng tiếng Việt:** Toàn bộ thông báo xác nhận hủy, phản hồi sau khi hủy, trạng thái rỗng/đang tải và thông báo lỗi ở các màn hình mới đều viết bằng tiếng Việt.
