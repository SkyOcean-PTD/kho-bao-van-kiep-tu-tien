# ✦ Kho Bảo Vạn Kiếp · All-in-One

Bản mod tiện ích tổng hợp (All-in-One) dành cho game **Vạn Kiếp Tu Tiên**, thiết kế theo kiến trúc bền vững (`TT.core` Proxy + Cầu dao cô lập lỗi từng tab + Tự động cập nhật 1 chạm).

* **Phiên bản hiện tại:** `v3.4.6`
* **Tương thích game:** `0.3.6d` (API `v1`)
* **Phím tắt mặc định:** `F8` (có thể đổi trong tab Hệ Thống hoặc bấm nút nổi góc dưới bên trái)

---

## 🌟 Các tính năng chính (7 Tab)

### 1. 📦 Kho Đồ
* **Tất Cả Đồ:** Bộ lọc 2 tầng (Loại đồ → Nhóm con), lọc theo phẩm cấp (`P1`–`P8`), lọc *Đang có* / *Yêu thích (★)*, sắp xếp thông minh gồm **`✦ Phù hợp bản thân`**.
* **Tooltip nổi:** Di chuột vào tên bất kỳ món đồ nào để xem đầy đủ chỉ số, mô tả và **hình dáng lưới mảnh kinh mạch**.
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

## 📥 Cài đặt

1. Tải file `kho-bao-van-kiep-v3.4.6.zip` mới nhất tại mục **Releases**.
2. Mở game **Vạn Kiếp Tu Tiên** → vào mục **Mod** → chọn nạp file `.zip` vừa tải.
3. Tải lại trang game, bấm phím **`F8`** hoặc nút **`✦ Kho Bảo`** ở góc dưới bên trái để sử dụng.

---

## ⚠️ Lưu ý
* Luôn bấm **Lưu tiến trình** trong game sau khi chỉnh sửa dữ liệu.
* Nên dùng nút **💾 Lưu ngay** ở tab `⚙ Hệ Thống` trước khi thực hiện các thay đổi lớn.