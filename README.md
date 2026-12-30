# ✦ KHO BẢO VẠN KIẾP · ALL-IN-ONE (`v3.4.2`)

> *"Nhất niệm phá cảnh nghịch thiên mệnh, cải căn hoán cốt định càn khôn.*  
> *Vạn bảo quy tâm, kinh mạch tự thành — tầm duyên vạn giới tại chưởng trung."*

**Kho Bảo Vạn Kiếp** là bộ công cụ hỗ trợ toàn diện dành cho **Vạn Kiếp Tu Tiên** (tương thích tốt với bản `0.3.6d`, `api_version: 1`), tích hợp quản lý kho đồ, linh thú, chỉ số nhân vật, tự xếp kinh mạch chuẩn gốc, radar sự kiện/tông môn, hỗ trợ đạo lữ – cầu tự, lưu cứu hộ 1 chạm và tự động cập nhật trực tiếp qua GitHub.

## ✨ Điểm Mới Nổi Bật Trong Bản v3.4.2

* **🧭 Radar & Định Vị Bản Đồ Chuẩn Gốc (`🧭 Radar & NPC`):**
  * Gọi thẳng lệnh HUD `bayToi` + `guide` để bản đồ tự bay camera tới mục tiêu và cắm vòng ghim gốc của game (loại bỏ hoàn toàn cách dò DOM/SVG cũ).
  * Giải mã chuẩn 100% tên Tông Môn, địa điểm & Chưởng môn qua `ctx.world.info`, `world/faction.sectInfo`, `run.npc` và `content.npc`, kèm bộ lọc gọn *(Đang tuyển đồ · Hợp linh căn · Chính / Tà)* và thời gian di chuyển thực tế.
  * Thêm nút **☁ Mở toàn bộ Sương mù** nạp toàn bộ ô bản đồ vào `run.daKhamPha` chỉ bằng 1 bấm.
* **💞 Hỗ Trợ Đạo Lữ & Cầu Tự (`🧭 Radar & NPC`):**
  * Thêm bộ lọc nhanh **Đạo lữ & Thân nhân**, nút **✨ Hồi sinh** (`song = true`), nút **💍 Kết Đạo lữ** (`danhPhan = 'dao_lu'`, kéo hảo cảm `100`) và nút **📍 Tới chỗ** để bay thẳng tới vị trí đạo lữ.
  * Bổ sung nút **♻ Xóa hồi chiêu** và công tắc **Cầu tự 100%** (bọc an toàn `character/family.conceiveChance` & `conceiveBlock`, bật/tắt tùy ý).
* **🧠 Kinh Mạch 7 Chỉ Số Thực Chiến & Bản Mệnh (`🌀 Kinh Mạch`):**
  * Tính trực tiếp đủ 7 chỉ số *(Linh lực, Tốc độ, Khí huyết %, Hộ thể %, Đột phá %, Kháng tâm ma %, Uy lực chiêu)* bằng hàm gốc `tinhKinhMach` của game.
  * Hỗ trợ chọn **Bộ 1 / 2 / 3**, **3 mục tiêu xếp** *(Chiến đấu · Bế quan · Đột phá)*, **📌 Ghim nguyên vị trí**, **🔄 Luôn giữ**, **🚫 Luôn bỏ**, **Đồ kho** và **Hoàn tác 3 bước**.
  * Tháo/lắp bằng lệnh gốc (`goManh`, `doiManh`, `datManh`, `switchLoadout`) kèm kiểm tra ô trống túi đồ trước khi áp dụng để tránh kẹt hoặc mất đồ.
  * Bổ sung 3 nút **Pháp Bảo Bản Mệnh** (`nv.natal`): **🛠 Chữa chấn tổn bản mệnh**, **⬆ Max Tâm huyết** (mốc Viên mãn) và **✒ Max bậc Dị văn** đã ngộ (`nv.natalRunes`).
* **💊 Xóa Dược Kháng, Sẹo Đạo Cơ & Linh Điền (`⚡ Nhân Vật`):**
  * Thêm nút **💊 Xóa Dược kháng** (`nv.drugUses = {}`) giúp uống đan tăng thọ, tu vi, đột phá không bị giảm dược lực.
  * Thêm nút **🩹 Xóa sẹo đột phá & chữa ô tổn** (dọn cờ `dot_pha_that_bai.*` và chữa ô kinh mạch `'ton' → 'thong'`).
  * Thêm nút **🌾 Thúc chín 100% Linh điền** (`chinNam = run.nam`) và **🧺 Thu hoạch tại chỗ** gọi trực tiếp lệnh gốc `harvestHerbs()`.
* **🛡 Lớp Bọc Chống Gãy Khi Game Update (`⚙ Hệ Thống` & Toàn Mod):**
  * **Proxy tự dò hàm `C(m)`:** Tự quét và tìm lại hàm theo tên trong `TT.core` nếu game dời sang module khác.
  * **Cầu dao cô lập lỗi từng tab:** Nếu 1 tab gặp lỗi chỉ tạm khóa riêng tab đó, 5 tab còn lại vẫn hoạt động bình thường.
  * **Chuẩn hóa & bảo vệ túi đồ:** Dùng `TT.itemBase` xử lý đồ có hạng (`~top` / `~low`), tự khóa thêm đồ ở bộ kinh mạch khác và đồ thuộc **bộ đồ đang gom (`itemSets`)** trong *Dọn Túi Nhanh*, nhận diện Linh Thú xuất chiến chuẩn qua `fieldFamiliars`.
  * **💾 Điểm lưu cứu hộ 1 chạm:** Lưu/khôi phục nhanh qua `TT.game.exportSave()` / `TT.game.importSave()` ngay trong tab `⚙ Hệ Thống`.

## 🧭 Bố Cục 6 Tab Chính

1. **📦 Kho Đồ:** *Tất Cả Đồ · Lọc Hệ (Chặt) · Dọn Túi Nhanh (bảo vệ đa bộ kinh mạch & bộ đồ đang gom).*
2. **🐾 Linh Thú:** *Chuồng đang nuôi (5 nhóm + nhận diện xuất chiến qua `fieldFamiliars` + Max đồng bộ) · Triệu hồi mới.*
3. **⚡ Nhân Vật:** *Cảnh giới & Tuổi · Xóa Dược kháng & Sẹo đột phá · Thúc chín & Thu hoạch Linh điền · Chỉ số Sức mạnh / Tu luyện · Linh Căn & Thể Chất · Tông Môn / Thù Oán / Danh Vọng.*
4. **🌀 Kinh Mạch:** *Công cụ nhanh (Đả thông, Phủ màu, Lĩnh ngộ, 3 nút Bản Mệnh, Dị hỏa, 4 Nghề, Bí phương, Hoàn Mỹ) · Tự Xếp Kinh Mạch 3 mục tiêu / Bộ 1–3 + Bảng so sánh 7 chỉ số + Undo 3 bước.*
5. **🧭 Radar & NPC:** *Sự Kiện & Đấu Giá · Tông Môn (lọc Tuyển đồ / Hợp linh căn / Chính-Tà, định vị trực tiếp bằng `bayToi` + `guide`) · Mở toàn bộ Sương mù · Đạo lữ, Cầu tự 100% & Quản lý NPC.*
6. **⚙ Hệ Thống:** *Điểm lưu cứu hộ 1 chạm · Kiểm tra API game · Đổi phím tắt (mặc định `F8`, `Esc` đóng nhanh) · Kéo thả nút nổi · Tự động cập nhật qua GitHub.*

## 📜 Hướng Dẫn Cài Đặt & Tự Động Cập Nhật

* **Cài mới lần đầu:**
  1. Tải file `kho-bao-van-kiep-v3.4.2.zip` tại mục **Releases** (không cần giải nén).
  2. Vào game → **Cài đặt** → **Mods** → **Cài mod** → chọn file `.zip` vừa tải.
  3. Tải lại trang game, bấm nút `✦ Kho Bảo` góc trái dưới hoặc phím `F8` để mở.
* **Cập nhật nhanh trong game (từ v3.1 trở lên):**
  * Mở mod (`F8`) → sang tab `⚙ Hệ Thống` → kiểm tra ô **Link JSON** trỏ về `https://raw.githubusercontent.com/SkyOcean-PTD/kho-bao-van-kiep-tu-tien/main/version.json` → bấm `🔄 Kiểm tra bản mới` → `⬇ Cài v3.4.2 ngay`.

## 🛡 An Toàn Dữ Liệu & Tương Thích

* **Không xung đột mod khác:** Tuyệt đối không ghi đè hay xóa các khóa `modData` thuộc mod khác trong file save.
* **Giữ nguyên cấu hình cá nhân:** Bảo toàn danh sách Yêu thích (`★`), vị trí nút nổi và phím tắt đã lưu trong `localStorage`.
* **Hoàn tác & Cứu hộ an toàn:** Luôn tự chụp ảnh trạng thái (`↩ Hoàn tác`) trước các thao tác chỉnh sửa lớn, kèm **Điểm lưu cứu hộ 1 chạm** (`💾 Lưu ngay` / `↺ Khôi phục`) để bạn yên tâm thử nghiệm trước khi lưu tiến trình game.