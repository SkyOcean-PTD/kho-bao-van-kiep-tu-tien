# ✦ Kho Bảo Vạn Kiếp · All-in-One (`v3.4.10`)

> *"Nhất niệm phá cảnh nghịch thiên mệnh, cải căn hoán cốt định càn khôn.  
> Vạn bảo quy tâm, kinh mạch tự thành — tông môn hưng thịnh, gia tộc trường tồn."*

Bản mod tiện ích tổng hợp (All-in-One) dành cho game **Vạn Kiếp Tu Tiên**, hỗ trợ cả **PC** và **Điện thoại**, thiết kế theo kiến trúc bền vững (`TT.core` Proxy + Cầu dao cô lập lỗi từng tab + Tự động cập nhật 1 chạm).

* **Phiên bản hiện tại:** `v3.4.10`
* **Tương thích game:** `0.3.6h` (API `v1`)
* **Phím tắt mặc định:** `F8` (có thể đổi trong tab Hệ Thống hoặc bấm nút nổi góc dưới bên trái)

---

## ✨ Điểm mới nổi bật trong `v3.4.10` (Bản vá tương thích `0.3.6h`)

* **Vá triệt để Tự Xếp Kinh Mạch cho Game `0.3.6h`:** Chuyển toàn bộ lõi tính toán sang `character/meridians` (`computeMeridians`, `isPiece`, `placementProblem`, `validPlacements`) và kiểm tra ô trống túi đồ qua `character/bag` (`bagCapacity`, `bagSlots`, `countInBag`), đồng thời giữ fallback an toàn.
* **Thêm Radar `🐾 Bãi Quái & Dược` gần nhất:** Khai thác module mới `world/enemy_spots` (`enemySpot`, `herbSpot`, `nearestHunt`) trong tab `🧭 Radar & NPC`, tự sắp xếp theo thời gian di chuyển ngắn nhất kèm nút **📍 Đi tới**.
* **Cập nhật mốc tương thích `0.3.6h`** và giữ sẵn nút **`🔬 Soi Full API`** trong tab `⚙ Hệ Thống`.

---

## ✨ Các tính năng đã ra mắt từ `v3.4.9`

* **Ra mắt tab riêng `🏯 Tông Môn` (3 mục con chuyên sâu):**
  * **🏛 Phát Triển:** Xem nhanh bậc tông, độ phồn thịnh, cấp bậc/công tích, tội lỗi và hạn vắng mặt; thao tác 1 chạm *Max Cấp Bậc & +100k Công Tích*, *Xóa Tội Lỗi & Hạn Vắng Mặt*, *Reset Hồi Chiêu* (bổng lộc, tiến cử, nhiệm vụ), *+20 / Max Phồn Thịnh (100)*, *Thăng Bậc Tông Môn* (`changeTier`) và *Lấp Đầy Ghế Trống* (`fillToGrowth` / `refillSeats`).
  * **👥 Nhân Sự:** Liệt kê toàn bộ trưởng lão & đệ tử còn sống trong tông, hỗ trợ `+1 Cảnh giới`, `Trẻ hóa 20t`, `Max 100 Hảo cảm`, `Bay tới` từng người hoặc nâng hàng loạt cho cả tông.
  * **🕊 Ngoại Giao & Chiến Sự:** Lọc và đổi nhanh quan hệ (*Trung lập* / *Đồng minh*) qua `setRel`; tự nhận diện khi tông đang có chiến tranh để hiện nút **`🕊 Ký Hòa Ước`** (`signPeace`) và **`🏆 Thắng Nhanh`** (`winWar`).
* **Hoàn thiện trọn bộ 5 nhóm tính năng cho tab `👨‍👩‍👧 Gia Tộc` (4 mục con):**
  * **🎓 Bồi Dưỡng:** Hiển thị bộ đếm số lượng trên từng nhóm lọc, **🎁 Tặng túi 1 chạm** (tính sẵn `cultivationPreview` + `giftAffinity`), gắn **✨ Thể chất hiếm**, nút **⚡ Đồng bộ & Chữa** (đẩy lên sát cảnh giới nhân vật chính ở mốc Đại viên mãn, sạch thương thế & tâm ma) và **✨ Hồi sinh tất cả**.
  * **💍 Hôn Sự & Hậu Duệ:** Bộ lọc kén dâu/rể (*Thiên/Biến dị căn*, *Thể chất hiếm*, *Cùng hệ con*, *Cảnh giới tối thiểu*), hồ sơ ứng viên đầy đủ kèm chấm điểm **Môn đăng hộ đối**, **🎊 Thiệp Báo Hỷ**, nút **💔 Gỡ duyên / Tái hôn**, **💍 Tác hợp tất cả độc thân**, gộp sẵn công tắc **👶 Cầu tự 100%** cùng thanh chỉnh **`GRANDCHILD_FACTOR`** (`×1` / `×2` / `×3` / `×5`).
  * **🌳 Gia Phả & Thu Nhận:** Sơ đồ thế hệ Đời 1–2–3 (bấm vào từng người để soi `bondsOf`) và nhận **Con nuôi** / thu **Đồ đệ** nhanh thiên kiêu ngoài thế giới.
  * **📍 Vị Trí & Cảnh Báo:** Gom nhóm vị trí gia tộc (*Cùng ô*, *Ở Động phủ / Tông môn*, *Đi lịch luyện xa*) và tự gắn thẻ cảnh báo đỏ khi tuổi chạm ≥80% thọ nguyên hoặc đã mất.

---

## 🌟 Các tính năng chính (8 Tab)

### 1. 📦 Kho Đồ
* **Tất Cả Đồ:** Bộ lọc 2 tầng (Loại đồ → Nhóm con), lọc theo phẩm cấp (`P1`–`P8`), lọc *Đang có* / *Yêu thích (★)*, sắp xếp thông minh gồm **`✦ Phù hợp bản thân`**, hiển thị ảnh icon `.webp` `28×28` trực tiếp trên danh sách.
* **Tooltip nổi chuyên sâu:** Di chuột (PC) hoặc chạm (điện thoại) vào món đồ để xem ảnh lớn `54×54`, đầy đủ chỉ số chiêu thức/linh lực/bị động/bộ đồ, thông tin bí phương/nguyên liệu, công dụng đan dược, giá gốc, tồn kho, mô tả và **hình dáng lưới mảnh kinh mạch**.
* **Lọc Hệ (Chặt):** Lọc chính xác vật phẩm theo hệ nguyên tố (Kim, Mộc, Thủy, Hỏa, Thổ, Lôi, Băng, Phong, Ám, Vô sắc).
* **💬 Hỏi Đáp Đồ (Offline):** Hỏi nhanh vật phẩm, công pháp hợp linh căn hoặc đan tặng Đạo lữ / Con cái tăng nhiều tu vi nhất kèm nút **`+ Thêm`** trực tiếp.
* **🗑 Dọn Túi Nhanh:** Tự động bảo vệ đồ đang lắp ở mọi Bộ Kinh Mạch (1–3), đồ bộ đang gom, Trang bị, Bản mệnh, Dị Hỏa, Vật theo kiếp, Nhiệm vụ và Món ★.

### 2. 🐾 Linh Thú
* Quản lý **Chuồng đang nuôi** (nhận diện thú xuất chiến qua `fieldFamiliars`, nâng Max đồng bộ 1 chạm, xóa nhanh).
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
* **🎓 Bồi Dưỡng:** Lọc có bộ đếm từng nhóm (`Con ruột`, `Con nuôi`, `Cháu`, `Đồ đệ`, `Đạo lữ`); tặng đan/quà trực tiếp 1 chạm từ túi, `+1 Cảnh giới`, `⚡ Đồng bộ & Chữa`, `🧬 Tẩy Thiên linh căn`, `✨ Đổi thể chất`, `🌿 Trẻ hóa 20t`, `✨ Hồi sinh` (lẻ & tất cả), `💖 Max 100 Hảo cảm`.
* **💍 Hôn Sự & Hậu Duệ:** Công tắc **👶 Cầu tự 100%**, tùy chỉnh tỉ lệ sinh cháu (`×1` / `×2` / `×3` / `×5`), bộ lọc kén dâu/rể, chấm điểm Môn đăng hộ đối, **`🎲 Tìm mối`** / **`💌 Chỉ hôn`** kèm **🎊 Thiệp Báo Hỷ**, **`💔 Gỡ duyên / Tái hôn`** và **`💍 Tác hợp tất cả độc thân`**.
* **🌳 Gia Phả & Thu Nhận:** Sơ đồ thế hệ Đời 1–2–3 (soi nhanh `bondsOf`) và nhận Con nuôi / thu Đồ đệ thiên kiêu ngoài thế giới.
* **📍 Vị Trí & Cảnh Báo:** Theo dõi vị trí gia tộc theo từng nhóm (*Cùng ô*, *Động phủ / Tông môn*, *Lịch luyện xa*) và cảnh báo đỏ tuổi thọ / đã mất.

### 6. 🏯 Tông Môn
* **🏛 Phát Triển:** Theo dõi bậc tông, phồn thịnh, công tích, tội lỗi & hạn vắng mặt; 1 chạm Max cấp bậc & công tích, xóa tội lỗi, reset hồi chiêu, đẩy phồn thịnh 100, thăng bậc tông môn và lấp đầy ghế trống.
* **👥 Nhân Sự:** Quản lý & bồi dưỡng toàn bộ trưởng lão, đệ tử trong tông (`+1 CG`, `Trẻ hóa 20t`, `Max 100 Hảo cảm`, `Bay tới`).
* **🕊 Ngoại Giao & Chiến Sự:** Đổi nhanh quan hệ (*Trung lập* / *Đồng minh*) và xử lý chiến tranh (*Ký Hòa Ước* / *Thắng Nhanh*).

### 7. 🧭 Radar & NPC
* **Sự Kiện & Đấu Giá:** Quét toàn bản đồ các điểm nóng, thời gian còn lại, phần thưởng và bay camera + ghim vị trí (`Đi tới`).
* **Tông Môn:** Lọc tông môn đang tuyển đồ, hợp linh căn, Chính/Tà.
* **Đạo Lữ & NPC:** Hỗ trợ **Cầu tự 100%** (xóa hồi chiêu, tự trẻ hóa nếu bị chặn tuổi cao), Kết Đạo lữ, Hồi sinh, Max Hảo cảm, Mở toàn bộ Sương mù bản đồ.

### 8. ⚙ Hệ Thống
* **Điểm Lưu Cứu Hộ 1 Chạm** (`exportSave` / `importSave`).
* Kiểm tra tương thích API game tự động & sao chép báo lỗi nhanh.
* **Tự động cập nhật (Auto-Update)** qua `version.json` trên GitHub và tùy chỉnh phím tắt mở mod.

---

## 📥 Cài đặt & Cập nhật

* **Cài mới lần đầu:**
  1. Tải file `kho-bao-van-kiep-v3.4.10.zip` mới nhất tại mục **Releases**.
  2. Mở game **Vạn Kiếp Tu Tiên** → vào mục **Mod** → chọn nạp file `.zip` vừa tải.
  3. Tải lại trang game, bấm phím **`F8`** hoặc nút **`✦ Kho Bảo`** ở góc dưới bên trái để sử dụng.
* **Cập nhật nhanh trong game (từ v3.1 trở lên):**
  * Mở mod (`F8`) → sang tab `⚙ Hệ Thống` → bấm `🔄 Kiểm tra bản mới` → `⬇ Cài v3.4.10 ngay`.

---

## ⚠️ Lưu ý & An toàn dữ liệu
* Luôn bấm **Lưu tiến trình** trong game sau khi chỉnh sửa dữ liệu.
* Nên dùng nút **💾 Lưu ngay** ở tab `⚙ Hệ Thống` trước khi thực hiện các thay đổi lớn.
* Tuyệt đối không ghi đè hay xóa các khóa `modData` thuộc mod khác và luôn bảo toàn cấu hình cá nhân (`★`, vị trí nút nổi, phím tắt) trong `localStorage`.
