# 🎁 KHO BẢO VẠN KIẾP · ALL-IN-ONE (v3.4.0)

> *"Nhất niệm phá cảnh nghịch thiên mệnh, cải căn hoán cốt định càn khôn.*  
> *Vạn bảo quy tâm, kinh mạch tự thành — tầm duyên vạn giới tại chưởng trung."*

**Kho Bảo Vạn Kiếp** là bản mod tiện ích toàn diện dành cho **Vạn Kiếp Tu Tiên** (mốc kiểm thử `0.3.6d`), được tối ưu gọn gàng thành **6 tab chính**, hỗ trợ quản lý kho đồ, linh thú, căn cơ nhân vật, tự xếp kinh mạch tối ưu, radar sự kiện/tông môn, nhân duyên NPC và tự động cập nhật trực tiếp qua GitHub.

---

## ✨ Điểm Mới Nổi Bật Trong Bản v3.4.0

* **🧠 Tự Xếp Kinh Mạch Tối Ưu (`🌀 Kinh Mạch`):**
  * Đầy đủ bộ lọc chuyên sâu: **Đường tu** (*Băng / Hỏa / Lôi / Kim / Thủy / Mộc / Phong / Ám*), bật/tắt **Món tà** (chính đạo), **Món nghịch** (tương khắc), **Đồ kho** (lấy thêm từ túi), **Luôn giữ** và **Luôn bỏ**.
  * Tự động xoay mảnh (`0–3`) trên lưới 11×11 (tự tránh tâm Đan Điền và ô chưa đả thông).
  * Hiện **Bảng So Sánh Trước / Sau** (*Ô phủ kín, Số món, Đúng màu hệ, Tương sinh, Nghịch, Điểm tối ưu*) trước khi áp dụng, kèm **Hoàn tác 3 bước riêng cho Kinh Mạch**.
* **🧭 Radar Sự Kiện, Đấu Giá & Vị Trí Tông Môn (`🧭 Radar & NPC`):**
  * Quét toàn bộ sự kiện đang diễn ra, đấu giá hội đang mở kèm phần thưởng và thời gian còn lại.
  * Theo dõi danh sách tông môn/thế lực trên bản đồ; bấm **📍 Ghim đường** để hiện thanh chỉ dẫn nổi ở góc màn hình.
* **🗑 Bán / Dọn Túi Nhanh Có Bảo Vệ (`📦 Kho Đồ`):**
  * Mặc định dọn nhanh đồ **Phàm (1) – Hoàng (2)** (tùy chỉnh được khung phẩm & loại), có xem trước danh sách và lưu Undo.
  * Tự động khóa bảo vệ: đồ đang lắp Kinh Mạch, Trang bị, Dị Hỏa, Nhiệm vụ, Yêu thích (`★`) và `lockedItems`.
* **🐾 Tách Đủ 5 Nhóm Linh Thú & Max Đồng Bộ (`🐾 Linh Thú`):**
  * Chuồng đang nuôi tách riêng: **⚔ Ngự thú xuất chiến**, **🐾 Linh thú**, **🪲 Trùng**, **👻 Hồn**, **🧟 Thi khôi**.
  * Nút **⬆ Max Đồng Bộ** tự nâng Hóa Thần ĐVM, Tư chất 4, Thân mật 100, mở đủ `skillSlots`/`traitSlots`, Passives bậc 4 và `swarm = 100`.
* **⚡ Chỉnh Sâu Chỉ Số & Tách Tuổi / Thọ Mất (`⚡ Nhân Vật`):**
  * Bổ sung ghi đè + nút **Max an toàn** cho `tucTue`, `breakthroughBonus`, `lifespanBonusPct`, `karmaDemon`, `binhCanh`, **Max Ý Cảnh** toàn hệ, cùng Cảnh giới/Tiểu cảnh giới.
  * Tách riêng **Ghi tuổi** và **🌿 Xóa thọ mất** (`lifespanLost = 0`).
  * Đổi **Linh Căn** & **Thể Chất** giữa kiếp, **Max Tông Môn**, **Xóa Thù Oán & Truy Sát**, **Max Danh Vọng**.
* **🔍 Chuẩn Hóa 100% Tìm Kiếm & Lọc Hệ Chặt:**
  * Hỗ trợ tìm kiếm đa từ khóa không dấu, cả `đ/Đ` trên mọi tab.
  * Tab **❄️ Lọc Hệ** và **🚀 Build Nhanh** chỉ lấy món có gắn thẻ hệ chuẩn (món không gắn thẻ vẫn tìm đầy đủ ở *Tất Cả Đồ*); **Build Nhanh** tự lấy phẩm cao nhất hiện có của hệ, không chặn UI và không ép `~top`.

---

## 🧭 Bố Cục 6 Tab Chính

1. **📦 Kho Đồ:** *Tất Cả Đồ* · *Lọc Hệ (Chặt)* · *Bán / Dọn Túi Nhanh*.
2. **🐾 Linh Thú:** *Chuồng đang nuôi* (5 nhóm + Max đồng bộ) · *Triệu hồi mới*.
3. **⚡ Nhân Vật:** *Cảnh giới & Tuổi* · *Chỉ số Sức mạnh / Tu luyện* · *Linh Căn & Thể Chất* · *Tông Môn / Thù Oán / Danh Vọng* · *Build Nhanh*.
4. **🌀 Kinh Mạch:** *Công cụ nhanh (Đả thông, Phủ màu, Lĩnh ngộ, 4 Nghề, Bí phương, Dị hỏa, Hoàn Mỹ)* · *Tự Xếp Kinh Mạch Tối Ưu* + *Bảng so sánh* + *Undo 3 bước*.
5. **🧭 Radar & NPC:** *Sự Kiện & Đấu Giá* · *Vị Trí Tông Môn (Ghim chỉ đường)* · *Quản Lý NPC (Max Hảo cảm 100)*.
6. **⚙ Hệ Thống:** *Kiểm tra API game* · *Đổi phím tắt (mặc định `F8`, `Esc` đóng nhanh)* · *Kéo thả nút nổi* · *Tự động cập nhật*.

---

## 📜 Pháp Quyết Cài Đặt & Cập Nhật

### Cài mới từ GitHub Releases
1. Truy cập: `https://github.com/phungtiendat28-arch/kho-bao-van-kiep-tu-tien/releases/latest`
2. Tải file **`kho-bao-van-kiep-v3.4.0.zip`** (không cần giải nén).
3. Vào game → **Cài đặt → Mods → Cài mod** → chọn file `.zip` → tải lại game.

### Tự động cập nhật trong game (từ v3.1+)
1. Mở **🎁 Kho Bảo Vạn Kiếp** (phím **`F8`**) → **⚙ Hệ Thống**.
2. Bấm **🔄 Kiểm tra bản mới** → **⬇ Cài v3.4.0 ngay**.
3. Sau khi chỉnh sửa, nhớ bấm **Lưu tiến trình** trong game.

---

## 🛡️ An Toàn & Tương Thích
* Không đụng chạm tới `modData` của các mod khác.
* Giữ nguyên cấu hình `localStorage` cũ (Yêu thích `★`, vị trí nút nổi, phím tắt).
* Luôn chụp **Undo snapshot** trước các thao tác lớn (riêng Kinh Mạch có thêm bộ nhớ Hoàn tác 3 bước).