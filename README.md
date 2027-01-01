# ✦ Kho Bảo Vạn Kiếp · All-in-One (`v3.5.1`)

> *"Nhất niệm thông vạn pháp, nhất bảo định càn khôn — Tụ linh bảo thiên hạ, chưởng khống đạo đồ vạn kiếp."*

**Kho Bảo Vạn Kiếp · All-in-One** là bộ công cụ hỗ trợ toàn diện dành cho **Vạn Kiếp Tu Tiên** (tương thích mốc `v0.3.7b` · API `v1`), được thiết kế theo tiêu chí **chuyên sâu — bám sát API lõi của game — bền bỉ và an toàn cho ngọc giản lưu kiếp**.

---

## 🧭 Tổng Quan 10 Đại Pháp Đàn (Hệ Thống Tab)

| Tab | Công Năng Trọng Tâm |
| :--- | :--- |
| **📦 Kho Đồ** | Tra cứu toàn kho vật phẩm, lọc 2 tầng & lọc hệ chặt, sắp xếp *Phù hợp bản thân*, **Trợ lý Hỏi Đáp Offline 100%**, Dọn túi thông minh tự động bảo hộ đồ đang dùng/bộ kinh mạch/bộ đồ. |
| **🐾 Linh Thú** | Quản lý chuồng nuôi, nhận diện Ngự thú xuất chiến, nâng Max đồng bộ và triệu hồi mới linh thú / trùng / hồn / thi khôi. |
| **⚡ Nhân Vật** | Điều chỉnh cảnh giới, tuổi thọ, chỉ số, linh căn, thể chất, xóa dược kháng & sẹo đạo cơ, nâng danh vọng và ý cảnh. |
| **🌀 Kinh Mạch** | Đả thông 100% ô, lĩnh ngộ toàn bộ đồ đang lắp, phủ màu hệ và **Tự Xếp Kinh Mạch đa lượt** chuẩn `computeMeridianEffects` cho Bộ 1–3 (3 mục tiêu: *Chiến đấu · Bế quan · Đột phá*, hoàn tác 3 bước). |
| **⚔ Bản Mệnh** *(Mới)* | Tế luyện Pháp Bảo Bản Mệnh chuyên sâu: luyện/đổi phôi chuẩn thiên phú (`innate`), hỗ trợ phôi P8 an toàn, thăng phẩm, quản lý 35 Dị văn & Biến dị, reset lượt Huyết luyện và luyện hóa Dị Hỏa. |
| **👨‍👩‍👧 Gia Tộc** | Bồi dưỡng đạo lữ/con cháu/đồ đệ, tặng quà hợp ý 1 chạm, Hôn sự & Hậu duệ (Cầu tự 100%, tỉ lệ sinh cháu, kén dâu rể), Cây gia phả, Thu nhận thiên kiêu và Cảnh báo tuổi thọ. |
| **🏡 Động Phủ** | Quản lý Động phủ, Linh điền, Trận pháp hộ phủ, Quản trị Gia tộc/Trang viên (`admin/*`, `progress/estate`), khám phá Động Thiên (`world/haven`) và rút đồ Kho phủ từ xa. |
| **🏯 Tông Môn** | Phát triển phồn thịnh, Nội vụ Chưởng môn (ngân khố, công trình, công xưởng, hội nghị), Nhân sự & Chiêu mộ thiên kiêu, Ngoại giao – Chư hầu – Chiến sự và Kho tông từ xa. |
| **🧭 Radar & NPC** | Quét cơ duyên, Đấu giá hội, Tông môn tuyển đồ, tra cứu NPC toàn giới kèm ghim tọa độ & bay camera trực tiếp trên bản đồ. |
| **⚙ Hệ Thống** | **Cầu dao cô lập lỗi** riêng từng tab, Hoàn tác thao tác (Undo), tùy chỉnh phím tắt (mặc định `F8`) và **Tự cập nhật 1 chạm** từ GitHub. |

---

## ⚔ Điểm Sáng Phiên Bản `v3.5.1` — Pháp Bảo Bản Mệnh Chuyên Sâu

* **Luyện & Đổi Phôi Chuẩn API Game:** Chọn bất kỳ Pháp khí/Pháp bảo nào từ Túi đồ hoặc Toàn kho, tự động xếp món *Hợp Linh căn* lên đầu và khởi tạo đủ trường `innate` (Thiên phú phôi) qua `character/natalRunes.innateRuneOf`.
* **Hỗ Trợ Phôi P8 (Nghịch Thiên) Bền & An Toàn:** Giữ nguyên 100% phôi P8 (chỉ số gốc, linh lực, chiêu thức) đồng thời khóa trần `grade = 7` (`base = 6`) theo đúng `balance/natal` của game — triệt tiêu hoàn toàn lỗi `-NaN năm` khi Huyết luyện và bảo toàn file save kể cả khi tắt mod hoặc game cập nhật.
* **Tế Luyện & Thăng Phẩm Toàn Diện:** Theo dõi thanh tiến độ Tâm huyết chuẩn mốc `NATAL_TIER_EXP` (`30 / 90 / 200`), thăng phẩm, biến dị Thiên phú phôi, chữa chấn tổn, **Reset lượt Huyết luyện** (`nv.natalTemper`), lĩnh ngộ 100% và tháo phôi trả về túi.
* **35 Dị Văn & Biến Dị:** Đọc trực tiếp danh sách Dị văn, phân nhóm và mô tả từ `character/natalRunes`; hỗ trợ ngộ nhanh Bậc 4, bật/tắt **Biến dị (`mutant`)** và khắc/gỡ đúng giới hạn khe `natalSlotCount`.
* **Dị Hỏa & Ôn Dưỡng:** Luyện hóa nhanh toàn bộ Dị Hỏa lên Bậc 9, xóa sạch Hỏa độc và nâng nghề Luyện Bảo lên Bậc 4.

---

## 📥 Hướng Dẫn Cài Đặt & Cập Nhật

### Cài đặt mới
1. Tải file `kho-bao-van-kiep-v3.5.1.zip` tại mục **Releases**.
2. Mở game **Vạn Kiếp Tu Tiên** → vào mục **Quản lý Mod** → nạp trực tiếp file `.zip`.
3. Tải lại trang, nhấn nút nổi **✦ Kho Bảo** ở góc trái dưới hoặc bấm phím **`F8`** để mở bảng điều khiển.

### Tự động cập nhật (từ bản cũ lên `v3.5.1`)
* Mở **Kho Bảo → ⚙ Hệ Thống → Kiểm tra bản mới → Cài đặt ngay**, sau đó tải lại trang để hoàn tất.
* Liên kết kiểm tra phiên bản mặc định:
  ```text
  [https://raw.githubusercontent.com/SkyOcean-PTD/kho-bao-van-kiep-tu-tien/main/version.json](https://raw.githubusercontent.com/SkyOcean-PTD/kho-bao-van-kiep-tu-tien/main/version.json)