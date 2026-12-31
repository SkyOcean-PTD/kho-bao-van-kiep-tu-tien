# ✦ Kho Bảo Vạn Kiếp · All-in-One (`v3.4.8`)

> *"Nhất niệm phá cảnh nghịch thiên mệnh, cải căn hoán cốt định càn khôn.  
> Vạn bảo quy tâm, kinh mạch tự thành — tâm duyên vạn giới tại chưởng trung."*

Bản mod tiện ích tổng hợp (All-in-One) dành cho game **Vạn Kiếp Tu Tiên**, hỗ trợ cả **PC** và **Điện thoại**, thiết kế theo kiến trúc bền vững (`TT.core` Proxy + Cầu dao cô lập lỗi từng tab + Tự động cập nhật 1 chạm).

* **Phiên bản hiện tại:** `v3.4.8`
* **Tương thích game:** `0.3.6d` (API `v1`)
* **Phím tắt mặc định:** `F8` (có thể đổi trong tab Hệ Thống hoặc bấm nút nổi góc dưới bên trái)

---

## ✨ Điểm mới nổi bật trong `v3.4.8`

* **Tối ưu giao diện điện thoại (không ảnh hưởng PC):**
  * Thanh 7 tab xếp **1 hàng ngang vuốt mượt**, danh sách nút tự xếp **2 tầng** dễ bấm, khung modal `94dvh` vừa màn hình và kéo nút nổi mượt với `touch-action: none`.
  * **Chạm để xem chi tiết vật phẩm:** Trên cảm ứng, chạm vào ảnh hoặc tên món đồ để mở bảng Tooltip chi tiết ở giữa màn hình có nút `✕` đóng (trên PC vẫn di chuột `hover` như cũ).
* **Mở rộng tab `👨‍👩‍👧 Gia Tộc` với mục `💍 Hôn Sự & Hậu Duệ`:**
  * Chỉnh tỉ lệ sinh cháu tự nhiên (**`×1` · `×2` · `×3` · `×5`**) qua `GRANDCHILD_FACTOR` để con cái tự sinh cháu đúng cây gia phả.
  * **`🎲 Tìm mối`** (`pickPartner`) và **`💌 Chỉ hôn`** (`wedNpcs`) cho con/cháu độc thân khớp 100% gia phả và nhật ký nhân mạch.
* **Dọn sạch cảnh báo & sửa lỗi vặt:**
  * Xóa trường lạ `entry` khỏi `mod.yaml` (`0 lỗi · 0 cảnh báo`), sửa lỗi lọc hệ/từ khóa cuối câu trong `💬 Hỏi Đáp Đồ`, Việt hóa danh mục `Bộ phận Khôi lỗi`, và bổ sung **Soi API Tông Môn** chuẩn bị cho v3.4.9.

---

## 🌟 Các tính năng chính (7 Tab)

### 1. 📦 Kho Đồ
* **Tất Cả Đồ:** Bộ lọc 2 tầng (Loại đồ → Nhóm con), lọc theo phẩm cấp (`P1`–`P8`), lọc *Đang có* / *Yêu thích (★)*, sắp xếp thông minh gồm **`✦ Phù hợp bản thân`**, hiển thị ảnh icon `.webp` `28×28` trực tiếp trên danh sách.
* **Tooltip nổi chuyên sâu:** Di chuột (PC) hoặc chạm (điện thoại) vào món đồ để xem ảnh lớn `54×54`, đầy đủ chỉ số chiêu thức/linh lực/bị động/bộ đồ, thông tin bí phương/nguyên liệu, công dụng đan dược, giá gốc, tồn kho, mô tả và **hình dáng lưới mảnh kinh mạch**.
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

### 5. 👨‍👩‍👧 Gia Tộc
* **🎓 Bồi Dưỡng:** Lọc riêng `Con ruột`, `Con nuôi`, `Cháu / Hậu duệ`, `Đồ đệ`, `Đạo lữ`; xem Linh căn, Thể chất, Tuổi, Cảnh giới, Vị trí; bồi dưỡng 1 chạm (`+1 Cảnh giới`, `Tẩy Thiên linh căn`, lấy `Đan tu vi` tốt nhất, `Trẻ hóa 20t`, `Hồi sinh`, `Max 100 Hảo cảm`) và thao tác hàng loạt cho cả nhóm.
* **💍 Hôn Sự & Hậu Duệ:** Tùy chỉnh tỉ lệ sinh cháu tự nhiên (`×1` / `×2` / `×3` / `×5`), **`🎲 Tìm mối`** tự động và **`💌 Chỉ hôn`** đích danh cho con/cháu độc thân khớp chuẩn gia phả.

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
  1. Tải file `kho-bao-van-kiep-v3.4.8.zip` mới nhất tại mục **Releases**.
  2. Mở game **Vạn Kiếp Tu Tiên** → vào mục **Mod** → chọn nạp file `.zip` vừa tải.
  3. Tải lại trang game, bấm phím **`F8`** hoặc nút **`✦ Kho Bảo`** ở góc dưới bên trái để sử dụng.
* **Cập nhật nhanh trong game (từ v3.1 trở lên):**
  * Mở mod (`F8`) → sang tab `⚙ Hệ Thống` → bấm `🔄 Kiểm tra bản mới` → `⬇ Cài v3.4.8 ngay`.

---

## ⚠️ Lưu ý & An toàn dữ liệu
* Luôn bấm **Lưu tiến trình** trong game sau khi chỉnh sửa dữ liệu.
* Nên dùng nút **💾 Lưu ngay** ở tab `⚙ Hệ Thống` trước khi thực hiện các thay đổi lớn.
* Tuyệt đối không ghi đè hay xóa các khóa `modData` thuộc mod khác và luôn bảo toàn cấu hình cá nhân (`★`, vị trí nút nổi, phím tắt) trong `localStorage`.