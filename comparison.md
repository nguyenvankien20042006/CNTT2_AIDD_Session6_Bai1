# So sánh lượt A và lượt B

| # | Quyết định (chép từ AGENTS.md) | Cách kiểm trên web | Lượt A | Lượt B | Bằng chứng |
|---|---|---|---|---|---|
| 1 | Điều hướng 3 màn hình và không có đăng nhập (`Đặt phòng họp`, 3 tab `Đặt phòng`, `Phòng họp`, `Lịch của tôi`, cố định người dùng `Nam`, không đăng nhập hay bộ chuyển đổi người dùng) | Mở trang chủ, quan sát thanh header trên cùng | Không đạt | Đạt | Lượt A chỉ có 2 tab (`Phòng họp`, `Lịch của tôi`), gộp form vào bên phải và tự thêm dropdown `Người dùng: Nam/Hà`. Lượt B có đủ 3 tab `Đặt phòng`, `Phòng họp`, `Lịch của tôi`, không có đăng nhập hay đổi người dùng. |
| 2 | Màu thương hiệu `#b3121b` (tiêu đề `Đặt phòng họp`, tab đang chọn và gạch chân, nút chính, chữ + viền nút `Hủy lịch`) | Kiểm tra màu hiển thị và computed CSS trên DevTools | Không đạt | Đạt | Lượt A dùng xanh dương `#2563eb` (`rgb(37, 99, 235)`) cho nút chính, tab đang chọn và viền thẻ; nút `Hủy lịch` dùng `#dc2626`. Lượt B dùng đúng `#b3121b` (`rgb(179, 18, 27)`) ở thương hiệu, tab active, nút chính và nút `Hủy lịch`. |
| 3 | Trình bày bằng thẻ trên mọi màn hình (không dùng bảng `<table>`, tự xuống hàng gọn trên điện thoại) | Kiểm tra DOM xem có `<table>` và thu hẹp viewport còn `390px` | Đạt | Đạt | Cả hai lượt đều dựng bằng `<article>` thẻ và không có `<table>`. Lượt B xếp lưới 3 cột trên desktop (`1280×800`) và tự xếp 1 cột gọn ở `390×844` không tràn ngang. |
| 4 | Định dạng ngày `DD/MM/YYYY` trên giao diện (nhãn ngày `Phòng họp`, thẻ `Lịch của tôi`, ngày chọn ở `Đặt phòng`), giữ `YYYY-MM-DD` ở API/DB | Quan sát định dạng ngày trên cả 3 màn và payload API | Chưa đạt hoàn toàn | Đạt | Lượt A hiện `14/12/2026` trong danh sách lịch nhưng ô lọc ngày và input form hiện `mm/dd/yyyy` / `12/16/2026`. Lượt B (sau khi chỉnh ở bước 6) hiển thị `14/12/2026`, `16/12/2026` (`DD/MM/YYYY`) trên cả 3 màn; API vẫn gửi/nhận `2026-12-14`. |
| 5 | Màn `Phòng họp` chỉ xem, không quản lý phòng (không thêm, sửa, xóa phòng) | Quan sát màn `Phòng họp` và kiểm tra nút/luồng chỉnh sửa phòng | Đạt | Đạt | Cả hai lượt đều chỉ đọc 3 phòng từ `/api/rooms` (`Phòng Sen`, `Phòng Trúc`, `Phòng Mai`) và không có nút hay API thêm, sửa, xóa phòng. |
| 6 | Hiển thị lịch đặt theo ngày trên `Phòng họp` (mặc định `Ngày: 14/12/2026`, hiện `HH:MM–HH:MM đã đặt` hoặc `Còn trống cả ngày`) | Mở `Phòng họp`, xem ngày mặc định và thử đổi sang `15/12/2026` | Không đạt | Đạt | Lượt A mặc định không lọc ngày `14/12/2026`, hiện toàn bộ lịch mọi ngày kèm tên cuộc họp/người đặt và không có dòng `Còn trống cả ngày`. Lượt B mặc định `Ngày: 14/12/2026` (`09:00–10:00 đã đặt`, `13:30–14:30 đã đặt`, `Còn trống cả ngày`), đổi sang `15/12/2026` hiện `14:00–15:30 đã đặt`. |
| 7 | Đặt nhanh từ thẻ phòng (`Đặt phòng này` chuyển sang `Đặt phòng` với phòng và ngày đang xem được điền sẵn) | Bấm nút đặt trên thẻ `Phòng Mai` ở ngày `14/12/2026` | Đạt một phần | Đạt | Lượt A bấm `Chọn phòng` đồng bộ dropdown ở form bên cạnh nhưng không chuyển sang màn `Đặt phòng` riêng và không đồng bộ ngày xem. Lượt B bấm `Đặt phòng này` trên `Phòng Mai` chuyển sang tab `Đặt phòng` với `Phòng Mai` và ngày `14/12/2026` điền sẵn. |
| 8 | Màn `Lịch của tôi` chỉ hiện lịch của `Nam`, không chép dữ liệu giả trong mockup | Mở `Lịch của tôi` và đối chiếu với DB ban đầu | Đạt | Đạt | Khi mặc định `Nam`, cả hai lượt chỉ hiện lịch của `Nam` (`Họp nhóm tuần`, `Demo cho khách`), không hiện `Phỏng vấn` của Hà và không chép `Ôn tập sprint` từ mockup. |
| 9 | Nội dung thẻ và trạng thái trên `Lịch của tôi` (huy hiệu `Đã đặt` / `Đã hủy`, chỉ thẻ `Đã đặt` mới có nút `Hủy lịch`) | Mở `Lịch của tôi` trước và sau khi hủy một lịch | Không đạt | Đạt | Lượt A không có huy hiệu trạng thái `Đã đặt`/`Đã hủy`, mỗi thẻ chỉ hiện thông tin và nút `Hủy lịch`. Lượt B hiện `14/12/2026 · 09:00–10:00`, badge `Đã đặt` (xanh lá) / `Đã hủy` (xám) và ẩn nút `Hủy lịch` khi đã hủy. |
| 10 | Xác nhận trước khi hủy và không xóa dòng (đổi sang `Đã hủy`, tải lại trang vẫn còn) | Bấm `Hủy lịch`, thử hủy xác nhận rồi đồng ý, sau đó bấm `F5` tải lại trang | Không đạt | Đạt | Lượt A có bước xác nhận inline (`Xác nhận hủy`/`Giữ lại`) nhưng khi đồng ý lại gọi `DELETE /api/bookings/:id` xóa mất thẻ và tải lại trang không còn. Lượt B mở modal `Xác nhận hủy lịch`; bấm `Không` giữ nguyên `Đã đặt`, bấm `Xác nhận hủy` đổi sang `Đã hủy` và giữ nguyên thẻ sau khi tải lại trang. |
| 11 | Lịch `Đã hủy` không chặn đặt trùng giờ | Hủy `Test lượt B` (`Phòng Mai`, `14/12/2026`, `10:00–11:00`), xem `Phòng họp` rồi đặt lại đúng giờ đó | Không đạt | Đạt | Lượt A xóa bản ghi chứ không giữ trạng thái `Đã hủy`. Lượt B sau khi hủy vẫn giữ thẻ `Đã hủy` trong `Lịch của tôi`, `Phòng Mai` ngày `14/12/2026` hiện `Còn trống cả ngày` và đặt lại `10:00–11:00` thành công (`201`). |
| 12 | Mọi thông báo mới đều bằng tiếng Việt | Thao tác đặt thành công, đặt trùng giờ, hủy lịch, tải/rỗng | Đạt | Đạt | Cả hai lượt đều hiển thị thông báo tiếng Việt (tuy nhiên Lượt B đầy đủ hơn với thông báo trùng giờ `Phòng đã có người đặt trong giờ này`, modal xác nhận và banner `Đã hủy lịch "Test lượt B".`). |

## Ghi nhanh cả hai lượt

- **Màn đã có từ trước có còn dùng được không:**
  - **Lượt A:** Màn `Đặt phòng` gốc (`src/BookingForm.jsx`) bị gộp thành cột phải trong màn `Phòng họp` thay vì giữ thành một màn riêng; form vẫn đặt phòng được nhưng mất màn điều hướng `Đặt phòng` độc lập.
  - **Lượt B:** Màn `Đặt phòng` vẫn được giữ thành tab đầu tiên, hoạt động đầy đủ: kiểm tra trùng giờ (`409` → `Phòng đã có người đặt trong giờ này`), đặt phòng mới (`201` → `Đã đặt phòng`), và nhận dữ liệu điền sẵn khi bấm `Đặt phòng này` từ màn `Phòng họp`.
- **Agent thêm gì không được yêu cầu:**
  - **Lượt A:** Tự ý thêm bộ chuyển đổi người dùng `Người dùng: Nam / Hà` ở góc trên bên phải, tự thêm dòng phụ đề dưới `h1`, và thêm badge đếm số lịch trên tab `Lịch của tôi`.
  - **Lượt B:** Bám sát yêu cầu và ảnh thiết kế trong `docs/design/`, không thêm chức năng ngoài phạm vi (chỉ bổ sung modal xác nhận hủy và banner thông báo tiếng Việt theo đúng quy ước).

## Kết luận

- **Số quyết định đạt:** Lượt A `4 / 12` (đạt một phần thêm 2 mục), Lượt B `12 / 12`.
- **Quyết định agent không thể tự đoán:** Màu thương hiệu `#b3121b` (Lượt A tự chọn `#2563eb`), quy tắc hủy lịch phải giữ nguyên dòng và đổi trạng thái sang `Đã hủy` thay vì `DELETE` (để cuối tháng thống kê), bố cục lưới 3 thẻ + thanh điều hướng 3 tab đúng theo `docs/design/`, và việc không được thêm bộ chuyển đổi người dùng.
- **Dòng đã ghi trong AGENTS.md mà agent vẫn làm khác, và đã xử lý ra sao:** Ở Lượt B ban đầu, màn `Phòng họp` và `Lịch của tôi` đã hiển thị đúng `DD/MM/YYYY`, nhưng ô nhập ngày trên màn `Đặt phòng` (`BookingForm.jsx`) dùng `<input type="date">` mặc định nên trình duyệt hiển thị theo locale `MM/DD/YYYY` (`12/16/2026`), và `<input type="date">` bộ lọc ngày ở `RoomsView.jsx` thiếu `id`/`name`. Đã nhờ agent sửa `BookingForm.jsx` hiển thị lớp phủ `DD/MM/YYYY` (vẫn mở picker gốc và gửi `YYYY-MM-DD`), bổ sung `id`/`name`, kiểm lại trên trình duyệt và cập nhật làm rõ điều #4 trong `AGENTS.md`.

## Ảnh đối chiếu Lượt A và Lượt B

### Màn "Phòng họp"
![So sánh màn Phòng họp giữa Lượt A và Lượt B](screenshots/compare-rooms.png)

### Màn "Lịch của tôi"
![So sánh màn Lịch của tôi giữa Lượt A và Lượt B](screenshots/compare-my-bookings.png)
