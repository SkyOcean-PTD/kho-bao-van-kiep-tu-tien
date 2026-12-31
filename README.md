# ✦ KHO BẢO VẠN KIẾP · ALL-IN-ONE (`v3.4.3`)

> *"Nhất niệm phá cảnh nghịch thiên mệnh, cải căn hoán cốt định càn khôn.*  
> *Vạn bảo quy tâm, kinh mạch tự thành — tâm duyên vạn giới tại chưởng trung."*

**Kho Bảo Vạn Kiếp** là bộ công cụ hỗ trợ toàn diện dành cho **Vạn Kiếp Tu Tiên** (tương thích tốt với bản `0.3.6d`, `api_version: 1`), tích hợp quản lý kho đồ, linh thú, chỉ số nhân vật, tự xếp kinh mạch tối ưu, radar sự kiện/tông môn, nhân duyên Đạo lữ & cầu tự, điểm lưu cứu hộ và tự động cập nhật trực tiếp qua GitHub.

---

## ✨ Điểm Mới Nổi Bật Trong Bản v3.4.3

* 👶 **Sửa Triệt Để Tính Năng Cầu Tự & Hỗ Trợ Đạo Lữ (`🧭 Radar & NPC`):**
  * Khắc phục hoàn toàn lỗi **ES Module khóa ghi (`read-only`)** khiến nút bật Cầu tự 100% ở bản cũ không có tác dụng; tự động báo trạng thái patch thực tế thay vì báo ảo.
  * Bổ sung nút **`👶 Cầu tự ngay`** ngay trên dòng từng Đạo lữ: tự xóa cờ hồi chiêu, kéo hảo cảm lên `100`, gọi trực tiếp hàm cầu tự của game và ép tỉ lệ `100%` an toàn trong đúng 1 lần gọi.
  * Hiển thị trực tiếp **lý do chặn thực tế (`conceiveBlock`)** ngay dưới tên Đạo lữ (khác ô bản đồ, đang mang thai, giới hạn con...).
  * Mở rộng **`♻ Xóa hồi chiêu`** quét sâu trên `npc`, `nhanVat`, `run.cooldowns` và `run.flags`, kèm nút **`🔍 Soi API`** chẩn đoán nhanh khi game đổi tên hàm.
* 🗺 **Radar Chuẩn Gốc, Định Vị Tông Môn & Mở Sương Mù (`🧭 Radar & NPC`):**
  * Gọi thẳng HUD gốc `bayToi` + `guide` để tự động bay camera và ghim mục tiêu trực tiếp trên bản đồ.
  * Giải mã chuẩn tên Tông Môn, địa điểm và Chưởng môn kèm thời gian di chuyển thực tế; bổ sung bộ lọc **Đang tuyển đồ**, **Hợp linh căn**, **Chính / Tà** và nút **`☁ Mở toàn bộ Sương mù`**.
* 🧠 **Tự Xếp Kinh Mạch 3 Mục Tiêu & Pháp Bảo Bản Mệnh (`🌀 Kinh Mạch`):**
  * Tính trực tiếp qua `tinhKinhMach` với 3 mục tiêu xếp (**Chiến đấu**, **Bế quan**, **Đột phá**) và hỗ trợ đủ **Bộ 1 / 2 / 3**.
  * Đầy đủ bộ lọc chuyên sâu: **Đường tu** (*Băng / Hỏa / Lôi / Kim / Thủy / Mộc / Phong / Ám*), bật/tắt **Món tà** (chính đạo), **Điểm nghịch**, **Đồ túi / Đồ kho**, **Ghim (`📌`)**, **Luôn giữ (`🔄`)** và **Luôn bỏ (`🚫`)**.
  * Hiện **Bảng So Sánh 7 Chỉ Số Thực Chiến Trước / Sau** (*Linh lực, Tốc độ, Khí huyết %, Hộ thể %, Đột phá %, Kháng tâm ma %, Uy lực chiêu*), kiểm tra ô trống túi đồ trước khi tháo/lắp bằng lệnh gốc và **Hoàn tác 3 bước riêng cho Kinh Mạch**.
  * Bổ sung 3 nút **Pháp Bảo Bản Mệnh**: *Chữa chấn tổn bản mệnh*, *Max Tâm huyết* và *Max bậc Dị văn*.
* 💊 **Xóa Dược Kháng, Sẹo Đột Phá & Linh Điền Động Phủ (`⚡ Nhân Vật`):**
  * Bổ sung nút **Xóa Dược kháng (`drugUses`)**, **Xóa sẹo đột phá & chữa ô kinh mạch bị tổn**.
  * Thêm **Thúc chín 100% Linh điền** và **Thu hoạch tại chỗ (`harvestHerbs`)** khi đứng tại Động phủ.
* 🗑 **Dọn Túi Nhanh Có Bảo Vệ Nâng Cao (`📦 Kho Đồ`):**
  * Tự động khóa bảo vệ: đồ đang lắp ở **mọi Bộ Kinh Mạch (1–3)**, đồ thuộc **Bộ đồ đang gom (`itemSets`)**, Trang bị, Bản mệnh, Dị Hỏa, Vật theo kiếp, Nhiệm vụ, Yêu thích (`★`) và `lockedItems`.
* 🐾 **Tách Đủ 5 Nhóm Linh Thú & Nhận Diện Xuất Chiến Chuẩn (`🐾 Linh Thú`):**
  * Nhận diện linh thú đang xuất chiến chính xác qua `fieldFamiliars`, tách riêng **Ngự thú xuất chiến**, **Linh thú**, **Trùng**, **Hồn**, **Thi khôi** kèm nút **`⬆ Max Đồng Bộ`**.
* 💾 **Điểm Lưu Cứu Hộ 1 Chạm & Lớp Bọc Siêu Bền (`⚙ Hệ Thống`):**
  * Hỗ trợ **`💾 Lưu ngay`** / **`↺ Khôi phục`** qua `exportSave` / `importSave` trước các mốc đột phá lớn.
  * Tích hợp **Proxy `C(m)`** tự dò hàm trong `TT.core` và **Cầu dao cô lập lỗi theo từng tab** giúp mod bền bỉ khi game cập nhật.

---

## 🧭 Bố Cục 6 Tab Chính

1. 📦 **Kho Đồ:** *Tất Cả Đồ · Lọc Hệ (Chặt) · Dọn Túi Nhanh (bảo vệ đa lớp).*
2. 🐾 **Linh Thú:** *Chuồng đang nuôi (5 nhóm + Max đồng bộ) · Triệu hồi mới.*
3. ⚡ **Nhân Vật:** *Cảnh giới & Tuổi · Dược kháng, Sẹo đột phá & Linh điền · Chỉ số Sức mạnh / Tu luyện · Linh Căn & Thể Chất · Tông Môn / Thù Oán / Danh Vọng.*
4. 🌀 **Kinh Mạch:** *Công cụ nhanh (Đả thông, Phủ màu, Lĩnh ngộ, Bản Mệnh, 4 Nghề, Bí phương, Dị hỏa, Hoàn Mỹ) · Tự Xếp Kinh Mạch 3 mục tiêu & Bộ 1–3 + Bảng so sánh 7 chỉ số + Undo 3 bước.*
5. 🧭 **Radar & NPC:** *Sự Kiện & Đấu Giá · Tông Môn (lọc tuyển đồ / hợp căn / chính-tà) · Đạo Lữ & NPC (Hồi sinh, Kết Đạo lữ, Cầu tự ngay 100%, Max Hảo cảm).*
6. ⚙ **Hệ Thống:** *Điểm lưu cứu hộ 1 chạm · Kiểm tra API game · Đổi phím tắt (mặc định `F8`, `Esc` đóng nhanh) · Kéo thả nút nổi · Tự động cập nhật qua GitHub.*

---

## 📜 Hướng Dẫn Cài Đặt & Tự Động Cập Nhật

* **Cài mới lần đầu:**
  1. Tải file `kho-bao-van-kiep-v3.4.3.zip` tại mục **Releases** (không cần giải nén).
  2. Vào game → **Cài đặt** → **Mods** → **Cài mod** → chọn file `.zip` vừa tải.
  3. Tải lại trang game, bấm nút `✦ Kho Bảo` góc trái dưới hoặc phím `F8` để mở.
* **Cập nhật nhanh trong game (từ v3.1 trở lên):**
  * Mở mod (`F8`) → sang tab `⚙ Hệ Thống` → bấm `🔄 Kiểm tra bản mới` → `⬇ Cài v3.4.3 ngay`.

---

## 🛡 An Toàn Dữ Liệu & Tương Thích

* **Không xung đột mod khác:** Tuyệt đối không ghi đè hay xóa các khóa `modData` thuộc mod khác trong file save.
* **Giữ nguyên cấu hình cá nhân:** Bảo toàn danh sách Yêu thích (`★`), tùy chọn Kinh Mạch, vị trí nút nổi và phím tắt đã lưu trong `localStorage`.
* **Hoàn tác an toàn & Lưu cứu hộ:** Tự động chụp ảnh trạng thái (`↩ Hoàn tác`) trước các thao tác chỉnh sửa lớn và hỗ trợ **Điểm lưu cứu hộ 1 chạm** để bạn yên tâm thử nghiệm trước khi bấm lưu tiến trình game.
