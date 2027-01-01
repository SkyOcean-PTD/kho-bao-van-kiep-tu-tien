# ✦ Kho Bảo Vạn Kiếp · All-in-One

> **Phiên bản hiện tại:** `v3.5.0a` · **Mốc game tương thích:** `0.3.7b` · **API:** `v1`  
> Bộ công cụ hỗ trợ toàn diện cho game Tu Tiên, thiết kế theo kiến trúc siêu bền (**TT.core Proxy** tự dò hàm + **Cầu dao cô lập lỗi** theo từng tab + **Tự động cập nhật 1 chạm**).

---

## ✨ Tính năng nổi bật

### 📦 1. Kho Đồ
* **Tất Cả Đồ & Lọc 2 tầng:** Lọc theo loại vật phẩm, nhóm con (Tu vi/Đột phá, Hồi phục, Thọ nguyên, Tâm pháp, Công kích, Phòng ngự...), phẩm cấp (`P1–P8`), sắp xếp **✦ Phù hợp bản thân** theo linh căn & cảnh giới.
* **Lọc Hệ (Chặt):** Lọc chính xác vật phẩm gắn thẻ hệ (Kim, Mộc, Thủy, Hỏa, Thổ, Lôi, Băng, Phong, Ám, Vô sắc) và thêm toàn bộ trong 1 chạm.
* **Tooltip & Icon chuẩn game:** Hiển thị ảnh vật phẩm, hình dáng mảnh Kinh mạch, chiêu thức, chỉ số bị động, công thức luyện chế và trạng thái đã thuộc bí phương.
* **💬 Hỏi Đáp Đồ (Offline 100%):** Hỏi tự nhiên về đan dược tặng Đạo lữ/Con cái tăng tu vi, công pháp hợp linh căn, đan tăng thọ nguyên... kèm nút `+ Thêm` trực tiếp.
* **🗑 Dọn Túi Nhanh:** Tự động bảo vệ đồ đang lắp ở mọi Bộ Kinh Mạch (1–3), đồ thuộc bộ đồ đang gom, Trang bị, Bản mệnh, Dị Hỏa, Vật theo kiếp, Nhiệm vụ, Món ★ và Đồ đã khóa.

### 🐾 2. Linh Thú
* Quản lý **Chuồng đang nuôi** (nhận diện chính xác Ngự thú xuất chiến qua `fieldFamiliars`), nâng **Max Đồng Bộ** (cảnh giới, tư chất, thân mật, ô kỹ năng/đặc tính/bị động).
* **Triệu hồi mới:** Lọc theo hệ, nhóm (Linh thú, Trùng, Hồn, Thi khôi), cảnh giới gốc và tùy chọn cảnh giới/tư chất khi tạo.

### ⚡ 3. Nhân Vật
* Chỉnh Cảnh giới, Tiểu cảnh giới, Tuổi, khôi phục Thọ nguyên đã mất.
* Xóa **Dược kháng**, xóa **Sẹo đột phá** & chữa ô kinh mạch bị tổn, thúc chín & thu hoạch Linh điền.
* Chỉnh nhanh toàn bộ tài nguyên (Linh thạch, Cống hiến, Điểm luân hồi, Tu vi, Lịch luyện, Túc tuệ, Ô túi thêm...) và 6 chỉ số gốc + xóa Tâm ma / Thương thế / Hỏa độc / Nghiệp ma / Bình cảnh.
* Đổi **Linh căn**, **Thể chất**, Max Ý cảnh tất cả hệ, Max Danh vọng, xóa Thù oán & Truy sát.

### 🌀 4. Kinh Mạch & Bản Mệnh
* Đả thông 100% ô kinh mạch, Lĩnh ngộ 100% đồ đang lắp, Phủ màu kinh mạch.
* Công cụ nhanh cho **Pháp bảo bản mệnh** (Chữa chấn tổn, Max Tâm huyết, Max bậc Dị văn), Max Dị Hỏa, Max 4 Nghề, Học hết Bí phương, Phẩm chất Hoàn Mỹ.
* **🧠 Tự Xếp Kinh Mạch Chuẩn Game:**
  * Tính trực tiếp bằng `computeMeridianEffects` gốc của game, hỗ trợ **Bộ 1–3** và **3 mục tiêu** (*Chiến đấu*, *Bế quan*, *Đột phá*).
  * Thuật toán xếp đa lượt kết hợp so sánh 2 chiến lược, ưu tiên tuyệt đối các món chọn **Luôn giữ**, hỗ trợ Ghim vị trí / Luôn bỏ / Đồ túi & Đồ kho, xem trước bảng chênh lệch 7 chỉ số và **Undo 3 bước**.

### 👨‍👩‍👧 5. Gia Tộc
* **🎓 Bồi Dưỡng:** Quản lý Con ruột, Con nuôi, Cháu, Đồ đệ, Đạo lữ; tăng cảnh giới, đồng bộ & chữa thương, tẩy Thiên linh căn, đổi Thể chất, trẻ hóa về 20 tuổi, hồi sinh và **🎁 Tặng quà trực tiếp từ túi**.
* **💍 Hôn Sự & Hậu Duệ:** Bật **Cầu tự 100%** (0 hồi chiêu), nhân tỉ lệ sinh cháu (`GRANDCHILD_FACTOR` ×1/×2/×3/×5), bộ lọc **Kén dâu/rể** chấm điểm Môn đăng hộ đối, tìm mối / chỉ hôn / gỡ duyên & Thiệp báo hỷ.
* **🌳 Gia Phả & Thu Nhận:** Xem cây gia phả 3 đời + soi quan hệ (`bondsOf`), nhận Con nuôi / thu Đồ đệ nhanh ngoài thế giới.
* **📍 Vị Trí & Cảnh Báo:** Tự động cảnh báo thành viên sắp hết thọ nguyên (≥80%) hoặc đã mất, kèm nút bay tới vị trí.

### 🏡 6. Động Phủ, Trang Viên & Động Thiên *(Mới ở v3.5.0)*
* **🏡 Động Phủ:** Theo dõi toàn bộ Động phủ sở hữu, số ô linh điền chín/đang trồng, thúc chín 1 chạm, thu hoạch tại chỗ, sửa & Max Phủ/Trận, bay tới nhanh.
* **🌾 Trang Viên (`progress/estate`):** Thu hoạch toàn bộ Trang viên (`collectEstate`), làm mới & hoàn thành việc vặt (`choresOf` / `doChore`), chăm sóc ruộng (`tendSeatField`) và mở khóa khu vực Trang viên.
* **🌌 Động Thiên (`world/haven`):** Xem toàn bộ Động Thiên / Hải vực ẩn, mở biết tọa độ (`learnHaven`), bay tới cổng (`havenAnchorPort`), vào thẳng (`enterHaven`) và rời Động Thiên (`exitHaven`).
* **📦 Kho Phủ:** Xem đồ cất trong kho các Động phủ (kèm icon + tooltip) và **Rút 1 / Rút hết** trực tiếp về túi đồ từ xa.

### 🏯 7. Tông Môn
* **🏛 Phát Triển:** Xem bậc tông, độ phồn thịnh, trạng thái tội lỗi; Max cấp bậc & +100k công tích, xóa tội lỗi & hạn vắng mặt, reset hồi chiêu Bổng lộc/Tiến cử/Nhiệm vụ, đẩy Phồn thịnh, Thăng bậc tông môn, Lấp đầy ghế trống.
* **👥 Nhân Sự:** Tìm thành viên trong tông, tăng cảnh giới, trẻ hóa, Max hảo cảm từng người hoặc cả tông.
* **🕊 Ngoại Giao & Chiến Sự:** Ký hòa ước / Thắng nhanh khi có chiến tranh; lọc thế lực (Thù địch, Đồng minh, Chư hầu), đổi quan hệ về Trung lập / Đồng minh và bay tới bản đồ.

### 🧭 8. Radar & NPC
* Quét **Sự kiện & Đấu giá hội** (kèm thời gian còn lại & phần thưởng), **Bãi Yêu thú & Linh dược** gần nhất, **Tông môn** (lọc đang tuyển đồ, hợp linh căn, Chính/Tà), **Mở toàn bộ sương mù bản đồ**.
* Quản lý **Đạo lữ & NPC**, kết Đạo lữ, trẻ hóa, bật Cầu tự 100%, hồi sinh, bay tới vị trí.

### ⚙ 9. Hệ Thống
* **💾 Điểm Lưu Cứu Hộ 1 Chạm** (`exportSave` / `importSave`) lưu cục bộ để quay xe an toàn.
* **🛡 Kiểm tra API game** & xuất báo lỗi nhanh.
* **🔄 Tự động cập nhật mod** trực tiếp từ GitHub + tùy chỉnh **Phím tắt** mở bảng (`F8`, `F9`, `Alt+K`, `~`).

---

## 📥 Hướng dẫn cài đặt

1. Tải file `kho-bao-van-kiep-v3.5.0.zip` mới nhất tại mục **[Releases](https://github.com/SkyOcean-PTD/kho-bao-van-kiep-tu-tien/releases)**.
2. Mở game Tu Tiên → vào mục **Quản lý Mod** → chọn **Cài đặt từ file `.zip`** (hoặc kéo thả file `.zip` vào).
3. Tải lại trang game. Nút nổi **✦ Kho Bảo** sẽ xuất hiện ở góc dưới bên trái (có thể kéo thả tự do), hoặc bấm phím **`F8`** để mở/đóng nhanh.

### 🔄 Tự động cập nhật
* Mặc định mod đã trỏ sẵn tới `version.json` trên nhánh `main` của repo này.
* Khi có bản mới, nút **✦ Kho Bảo** sẽ hiện chấm xanh lá; chỉ cần vào tab **⚙ Hệ Thống** → bấm **⬇ Cài bản mới ngay** là xong.

---

## ⚠️ Lưu ý
* Sau khi chỉnh sửa chỉ số, vật phẩm hoặc dữ liệu lưu, nhớ bấm **Lưu tiến trình** trong game.
* Nên tạo **Điểm Lưu Cứu Hộ 1 Chạm** ở tab `⚙ Hệ Thống` trước khi thử nghiệm các thay đổi lớn.