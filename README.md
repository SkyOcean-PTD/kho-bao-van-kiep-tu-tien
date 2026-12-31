# ✦ Kho Bảo Vạn Kiếp · All-in-One (`v3.4.7`)

> *"Nhất niệm phá cảnh nghịch thiên mệnh, cải căn hoán cốt định càn khôn.  
> Vạn bảo quy tâm, kinh mạch tự thành — tâm duyên vạn giới tại chưởng trung."*

Bản mod tiện ích tổng hợp (All-in-One) dành cho game **Vạn Kiếp Tu Tiên**, thiết kế theo kiến trúc bền vững (`TT.core` Proxy + Cầu dao cô lập lỗi từng tab + Tự động cập nhật 1 chạm).

* **Phiên bản hiện tại:** `v3.4.7`
* **Tương thích game:** `0.3.6d` (API `v1`)
* **Phím tắt mặc định:** `F8` (có thể đổi trong tab Hệ Thống hoặc bấm nút nổi góc dưới bên trái)

---

## ✨ Điểm mới nổi bật trong `v3.4.7`

* **Hiển thị ảnh icon thật (`.webp`) của vật phẩm (`📦 Kho Đồ`):**
  * Hiện trực tiếp ảnh thu nhỏ `28×28` ngay bên trái mỗi món trong danh sách **Kho Đồ** và ảnh lớn `54×54` (viền màu theo phẩm cấp) trong bảng **Tooltip** nổi, tự động fallback nếu món nào không có ảnh riêng.
* **Đầy đủ thông tin chuyên sâu như bảng gốc trong game:**
  * **Bí phương (`don_phuong`):** Tự tra `ctx.content.donPhuong` để hiện trạng thái đã thuộc `✓` / chưa thuộc, khung **Luyện ra** (kèm ảnh + phẩm cấp thành phẩm), và danh sách **Nguyên liệu cần** kèm số lượng hiện có trong túi (tô xanh nếu đủ, đỏ nếu thiếu).
  * **Pháp khí / Công pháp / Phù lục:** Hiện đầy đủ **Chiêu thức** (tên chiêu, uy lực, dạng, hồi chiêu, hiệu ứng), **Linh lực**, **Bị động**, **Bộ đồ** (nếu thuộc `itemSet`) và giữ gọn lưới hình dáng mảnh kinh mạch ở góc phải.
  * **Đan dược:** Hiện rõ công dụng (`dung`), tác dụng **Bế quan** (như `+30%` tu luyện trong 20 năm), và cảnh báo số lần đã dùng nếu có dược kháng.
  * **Dòng tổng kết:** Hiển thị `🎒 Trong túi: ×N` (hoặc chưa có), giá gốc linh thạch và phần mô tả in nghiêng gọn gàng.

---

## 🌟 Các tính năng chính (7 Tab)

### 1. 📦 Kho Đồ
* **Tất Cả Đồ:** Bộ lọc 2 tầng (Loại đồ → Nhóm con), lọc theo phẩm cấp (`P1`–`P8`), lọc *Đang có* / *Yêu thích (★)*, sắp xếp thông minh gồm **`✦ Phù hợp bản thân`**, hiển thị ảnh icon `.webp` `28×28` trực tiếp trên danh sách.
* **Tooltip nổi chuyên sâu:** Di chuột vào tên bất kỳ món đồ nào để xem ảnh lớn `54×54`, đầy đủ chỉ số chiêu thức/linh lực/bị động/bộ đồ, thông tin bí phương/nguyên liệu, công dụng đan dược, giá gốc, tồn kho, mô tả và **hình dáng lưới mảnh kinh mạch**.
* **Lọc Hệ (Chặt):** Lọc chính xác vật phẩm theo hệ nguyên tố (Kim, Mộc, Thủy, Hỏa, Thổ, Lôi, Băng, Phong, Ám, Vô sắc).
* **💬 Hỏi Đáp Đồ (Offline):** Hỏi nhanh vật phẩm, công pháp hợp linh căn hoặc đan tặng Đạo lữ / Con cái tăng nhiều tu vi nhất kèm nút **`+ Thêm`** trực tiếp.
* **🗑 Dọn Túi Nhanh:** Tự động bảo vệ đồ đang lắp ở mọi Bộ Kinh Mạch (1–3), đồ bộ đang gom, Trang bị, Bản mệnh, Dị Hỏa, Vật theo kiếp, Nhiệm vụ và Món ★.

### 2. 🐾 Linh Thú
* Quản lý **Chuồng đang nuôi** (nhận diện thú xuất chiến, nâng Max đồng bộ 1 chạm, xóa nhanh).
* **Triệu hồi mới:** Lọc theo hệ, nhóm (Linh thú, Trùng, Hồn, Thi khôi), tùy chọn cảnh giới & tư chất khi tạo.

### 3. ⚡ Nhân Vật
* Chỉnh nhanh Cảnh giới, Tiểu cảnh giới, Tuổi thọ (đồng bộ `namSinh`), xóa thọ nguyên đã mất.
* Xóa Dược kháng, xóa sẹo đột phá & chữa ô kinh mạch bị tổn, thúc chín & thu hoạch Linh điền Động phủ.
* Chỉnh toàn bộ chỉ số sức mạnh, tài nguyên (Linh thạch, Cống hiến, Điểm luân hồi, Tu vi...), Linh căn, Thể chất, Ý cảnh và Tông môn.

### 4. 🌀 Kinh Mạch
* Đả thông 100% ô, Lĩnh ngộ 100% đồ đang lắp, Phủ màu kinh mạch theo hệ.
* Hỗ trợ Pháp bảo bản mệnh (Chữa chấn tổn, Max Tâm huyết, Max bậc Dị văn), Max Dị Hỏa, Max 4 Nghề, Học hết Bí phương.
* **Tự Xếp Kinh Mạch chuẩn game (`tinhKinhMach`):** Hỗ trợ 3 mục tiêu (*Chiến đấu / Bế quan / Đột phá*), xếp riêng Bộ 1–3, tùy chọn Ghim / Giữ / Bỏ món, xem bảng so sánh 7 chỉ số trước–sau và **Undo 3 bước**.

### 5. 👨‍👩‍👧 Con & Đồ Đệ
* Lọc riêng `Con ruột`, `Con nuôi`, `Cháu / Hậu duệ`, `Đồ đệ`, `Đạo lữ`.
* Xem nhanh Linh căn, Thể chất, Tuổi, Cảnh giới, Vị trí.
* Bồi dưỡng 1 chạm: `+1 Cảnh giới`, `Tẩy Thiên linh căn`, lấy `Đan tu vi` tốt nhất, `Trẻ hóa 20t`, `Hồi sinh`, `Max 100 Hảo cảm` và thao tác hàng loạt cho cả nhóm.

### 6. 🧭 Radar & NPC
* **Sự Kiện & Đấu Giá:** Quét toàn bản đồ các điểm nóng, thời gian còn lại, phần thưởng và bay camera + ghim vị trí (`Đi tới`).
* **Tông Môn:** Lọc tông môn đang tuyển đồ, hợp linh căn, Chính/Tà.
* **Đạo Lữ & NPC:** Hỗ trợ **Cầu tự 100%** (xóa hồi chiêu, tự trẻ hóa nếu bị chặn tuổi cao), Kết Đạo lữ, Hồi sinh, Max Hảo cảm, Mở toàn bộ Sương mù bản đồ.

### 7. ⚙ Hệ Thống
* **Điểm Lưu Cứu Hộ 1 Chạm** (`exportSave` / `importSave`).
* Kiểm tra tương thích API game tự động & sao chép báo lỗi nhanh.
* **Tự động cập nhật (Auto-Update)** qua `version.json` trên GitHub và tùy chỉnh phím tắt mở mod.

---

## 📥 Cài đặt & Cập nhật

* **Cài mới lần đầu:**
  1. Tải file `kho-bao-van-kiep-v3.4.7.zip` mới nhất tại mục **Releases**.
  2. Mở game **Vạn Kiếp Tu Tiên** → vào mục **Mod** → chọn nạp file `.zip` vừa tải.
  3. Tải lại trang game, bấm phím **`F8`** hoặc nút **`✦ Kho Bảo`** ở góc dưới bên trái để sử dụng.
* **Cập nhật nhanh trong game (từ v3.1 trở lên):**
  * Mở mod (`F8`) → sang tab `⚙ Hệ Thống` → bấm `🔄 Kiểm tra bản mới` → `⬇ Cài v3.4.7 ngay`.

---

## ⚠️ Lưu ý & An toàn dữ liệu
* Luôn bấm **Lưu tiến trình** trong game sau khi chỉnh sửa dữ liệu.
* Nên dùng nút **💾 Lưu ngay** ở tab `⚙ Hệ Thống` trước khi thực hiện các thay đổi lớn.
* Tuyệt đối không ghi đè hay xóa các khóa `modData` thuộc mod khác và luôn bảo toàn cấu hình cá nhân (`★`, vị trí nút nổi, phím tắt) trong `localStorage`.