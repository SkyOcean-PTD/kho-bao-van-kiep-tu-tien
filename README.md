# ✦ KHO BẢO VẠN KIẾP · ALL-IN-ONE (`v3.4.1`)

> *"Nhất niệm phá cảnh nghịch thiên mệnh, cải căn hoán cốt định càn khôn.*  
> *Vạn bảo quy tâm, kinh mạch tự thành — tầm duyên vạn giới tại chưởng trung."*

**Kho Bảo Vạn Kiếp** là bộ công cụ hỗ trợ toàn diện dành cho **Vạn Kiếp Tu Tiên** (tương thích tốt với bản `0.3.6d`, `api_version: 1`), tích hợp quản lý kho đồ, linh thú, chỉ số nhân vật, tự xếp kinh mạch tối ưu, radar sự kiện/tông môn, nhân duyên NPC và tự động cập nhật trực tiếp qua GitHub.

---

## ✨ Điểm Mới Nổi Bật Trong Bản v3.4.1

* **🧠 Tự Xếp Kinh Mạch Tối Ưu & So Sánh 7 Chỉ Số Thực Chiến (`🌀 Kinh Mạch`):**
  * Đầy đủ bộ lọc chuyên sâu: **Đường tu** (*Băng / Hỏa / Lôi / Kim / Thủy / Mộc / Phong / Ám*), bật/tắt **Món tà** (chính đạo), **Món nghịch** (tương khắc), **Đồ kho** (lấy thêm từ túi), **Luôn giữ** và **Luôn bỏ**.
  * Tự động xoay mảnh (`0–3`) trên lưới 11×11 (tự tránh tâm Đan Điền `(5,5)` và các ô chưa đả thông).
  * Hiện **Bảng So Sánh Thực Chiến Trước / Sau** cho đủ 7 chỉ số (*Linh lực, Tốc độ, Khí huyết %, Hộ thể %, Đột phá %, Kháng tâm ma %, Uy lực chiêu*) cùng 4 ô tóm tắt (*Ô phủ kín, Số món, Tương sinh, Nghịch*) và **Hoàn tác 3 bước riêng cho Kinh Mạch**.
* **🧭 Radar Sự Kiện, Đấu Giá & Định Vị Tông Môn Trên Bản Đồ (`🧭 Radar & NPC`):**
  * Quét toàn bộ sự kiện đang diễn ra, đấu giá hội đang mở kèm phần thưởng và thời gian còn lại.
  * Hiển thị chuẩn xác tên Tông Môn & địa điểm trên bản đồ; bấm **📍 Đi tới** sẽ tự động đóng bảng, căn giữa bản đồ game và bật **vòng tròn ping định vị** trực tiếp lên điểm cần đến.
* **🗑 Bán / Dọn Túi Nhanh Có Bảo Vệ (`📦 Kho Đồ`):**
  * Mặc định dọn nhanh đồ **Phàm (1) – Hoàng (2)** (tùy chỉnh được khung phẩm & loại), có xem trước danh sách và tự lưu Undo trước khi xóa.
  * Tự động khóa bảo vệ: đồ đang lắp Kinh Mạch, Trang bị, Dị Hỏa, Nhiệm vụ, Yêu thích (`★`) và `lockedItems`.
* **🐾 Tách Đủ 5 Nhóm Linh Thú & Max Đồng Bộ (`🐾 Linh Thú`):**
  * Chuồng đang nuôi tách riêng: **⚔ Ngự thú xuất chiến**, **🐾 Linh thú**, **🪲 Trùng**, **👻 Hồn**, **🧟 Thi khôi**.
  * Nút **⬆ Max Đồng Bộ** tự nâng Hóa Thần ĐVM, Tư chất 4, Thân mật 100, mở đủ `skillSlots` / `traitSlots`, Passives bậc 4 và `swarm = 100`.
* **⚡ Chỉnh Sâu Chỉ Số & Tách Tuổi / Thọ Mất (`⚡ Nhân Vật`):**
  * Bổ sung ghi đè + nút **Max an toàn** cho `tucTue`, `breakthroughBonus`, `lifespanBonusPct`, `karmaDemon`, `binhCanh`, **Max Ý Cảnh** toàn hệ, cùng Cảnh giới / Tiểu cảnh giới.
  * Tách riêng **Ghi tuổi** và **🌿 Xóa thọ mất** (`lifespanLost = 0`).
  * Đổi **Linh Căn & Thể Chất** giữa kiếp, **Max Tông Môn**, **Xóa Thù Oán & Truy Sát**, **Max Danh Vọng**.
* **🔍 Chuẩn Hóa 100% Tìm Kiếm & Lọc Hệ Chặt:**
  * Hỗ trợ tìm kiếm đa từ khóa không dấu, cả `đ/Đ` trên mọi tab.
  * Tab **❄️ Lọc Hệ** và **🚀 Build Nhanh** chỉ lấy món có gắn thẻ hệ chuẩn (món không gắn thẻ vẫn tìm đầy đủ ở *Tất Cả Đồ*); **Build Nhanh** tự lấy phẩm cao nhất hiện có của hệ, không chặn UI và không ép `~top`.
* **✦ Nút Mở Mod Kính Mờ Gọn Đẹp:**
  * Thiết kế dạng viên thuốc **`✦ Kho Bảo`** (`backdrop-filter: blur`), hỗ trợ kéo thả đổi vị trí và có chấm sáng báo bản cập nhật mới hoặc lỗi API.

---

## 🧭 Bố Cục 6 Tab Chính

1. **📦 Kho Đồ:** *Tất Cả Đồ · Lọc Hệ (Chặt) · Bán / Dọn Túi Nhanh.*
2. **🐾 Linh Thú:** *Chuồng đang nuôi (5 nhóm + Max đồng bộ) · Triệu hồi mới.*
3. **⚡ Nhân Vật:** *Cảnh giới & Tuổi · Chỉ số Sức mạnh / Tu luyện · Linh Căn & Thể Chất · Tông Môn / Thù Oán / Danh Vọng · Build Nhanh.*
4. **🌀 Kinh Mạch:** *Công cụ nhanh (Đả thông, Phủ màu, Lĩnh ngộ, 4 Nghề, Bí phương, Dị hỏa, Hoàn Mỹ) · Tự Xếp Kinh Mạch Tối Ưu + Bảng so sánh 7 chỉ số + Undo 3 bước.*
5. **🧭 Radar & NPC:** *Sự Kiện & Đấu Giá · Vị Trí Tông Môn (Định vị trực tiếp trên map) · Quản Lý NPC (Max Hảo cảm 100).*
6. **⚙ Hệ Thống:** *Kiểm tra API game · Đổi phím tắt (mặc định `F8`, `Esc` đóng nhanh) · Kéo thả nút nổi · Tự động cập nhật qua GitHub.*

---

## 📜 Hướng Dẫn Cài Đặt & Tự Động Cập Nhật

* **Cài mới lần đầu:**
  1. Tải file **`kho-bao-van-kiep-v3.4.1.zip`** tại mục **Releases** (không cần giải nén).
  2. Vào game → **Cài đặt → Mods → Cài mod** → chọn file `.zip` vừa tải.
  3. Tải lại trang game, bấm nút **`✦ Kho Bảo`** góc trái dưới hoặc phím **`F8`** để mở.
* **Cập nhật nhanh trong game (từ v3.1 trở lên):**
  * Mở mod (`F8`) → sang tab **`⚙ Hệ Thống`** → bấm **`🔄 Kiểm tra bản mới`** → **`⬇ Cài v3.4.1 ngay`**.

---

## 🛡 An Toàn Dữ Liệu & Tương Thích

* **Không xung đột mod khác:** Tuyệt đối không ghi đè hay xóa các khóa `modData` thuộc mod khác trong file save.
* **Giữ nguyên cấu hình cá nhân:** Bảo toàn danh sách Yêu thích (`★`), vị trí nút nổi và phím tắt đã lưu trong `localStorage`.
* **Hoàn tác an toàn:** Luôn tự chụp ảnh trạng thái (**↩ Hoàn tác**) trước các thao tác chỉnh sửa lớn để bạn yên tâm thử nghiệm trước khi bấm lưu tiến trình game.