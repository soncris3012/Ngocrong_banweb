# Ngoc Rong Online Web (React + HTML5 Canvas + Supabase)

> Phiên bản web mô phỏng gameplay **Ngọc Rồng Online / Chú Bé Rồng** xây dựng bằng **React 18**, **Vite**, **HTML5 Canvas 2D Engine (60 FPS)**, đồng bộ dữ liệu qua **Supabase PostgreSQL / Realtime** và triển khai liên tục trên **Vercel**.

- **Live Demo:** https://ngocrong-banweb.vercel.app
- **Repository:** https://github.com/soncris3012/Ngocrong_banweb

![Dragon Ball Web Banner](public/200.webp)

---

## 1. Tính năng nổi bật

- **3 Chủng tộc & Cụm máy chủ:**
  - **Trái Đất** (`Vũ trụ 1`), **Xayda** (`Vũ trụ 2`), **Namếc** (`Vũ trụ 3`) cùng hệ thống máy chủ mở rộng trong `ServerSelectModal`.
  - 27 kỹ năng chia theo 3 hành tinh (Cấp 1–9), biến hình, hợp thể Porata và hệ thống **Đệ Tử** đi cùng hỗ trợ chiến đấu & mặc **Cải Trang**.
- **Hệ thống Bản đồ & Cốt truyện:**
  - Mạng lưới **48 bản đồ** đa tầng địa hình (Nhà Gôhan, Làng Aru, Đảo Kame, Tháp Karin, Thần Điện, Làng Mori, Đảo Guru, Làng Kakarot, Thế Giới Tương Lai, Hành Tinh Cold, Hành Tinh Ngục Tù...).
  - Chuỗi **13 nhiệm vụ cốt truyện** theo từng giai đoạn kèm nhân vật **Mèo Xanh Bay (Puar)** xuất hiện hướng dẫn nhiệm vụ, báo vị trí gọi Rồng Thần toàn server và tự động bay đi khi hoàn tất.
- **Hệ thống Rồng Thần & Rương Đồ:**
  - **Rồng Thần Trái Đất (1★–7★):** kiểm tra điều kiện bản đồ ngoài trời, khóa giao dịch toàn server (atomic lock `IDLE -> SUMMONING -> WAITING_WISH -> COOLDOWN` 30 phút), bầu trời tối đen & sấm chớp, cùng 6 điều ước cân bằng chỉ số.
  - **Rồng Thần Namek (Porunga):** 7 viên ngọc phân bổ trên bản đồ, Rađa dò ngọc, hào quang nhận diện & bật cờ PK khi mang ngọc, triệu hồi tại Làng Mori.
  - **Rồng Thần Siêu Cấp & Sao Đen:** hỗ trợ Ngọc Rồng Siêu Cấp (`#1015`) & bộ 7 Sao Đen (`#372–#378`) với các điều ước cấp cao.
  - **Rương Đồ phân trang (25 ô/trang):** hỗ trợ lưu trữ trang bị Tân Thủ, Thần Linh, Hủy Diệt, Thiên Sứ, Cải Trang, Phụ Kiện, Sao Pha Lê và Ngọc Rồng.

---

## 2. Phím điều khiển

| Phím | Chức năng |
| :--- | :--- |
| `A / D` hoặc `◀ / ▶` | Di chuyển trái / phải |
| `W` / `▲` / giữ bay | Nhảy và bay trên không |
| `S` / `▼` | Hạ cánh nhanh |
| `Space` hoặc `J` | Tấn công / dùng chiêu đang chọn |
| `1` – `5` | Dùng nhanh kỹ năng trên thanh skill |
| `L` hoặc `G` | Gồng KI hồi phục năng lượng |
| `H` hoặc `6` | Ăn Đậu Thần |
| `E` | Tương tác NPC / qua cửa gần nhất |
| `M` / `B` / `C` | Mở / đóng cửa sổ Nhân Vật & Hành Trang |

---

## 3. Cài đặt & Chạy Local

```bash
# 1. Cài đặt dependencies
npm install

# 2. Chạy dev server (Vite)
npm run dev
# Mở trình duyệt tại http://localhost:5173

# 3. Build bản production
npm run build
```

---

## 4. Cấu hình Supabase & Vercel

- Schema & migration nằm trong thư mục `supabase/` (`schema.sql` và `supabase/migrations/20261130_shenron_system.sql`).
- Có thể cấu hình biến môi trường `VITE_SUPABASE_URL` và `VITE_SUPABASE_ANON_KEY`; nếu chưa cấu hình máy chủ riêng, game vẫn vận hành ổn định với lớp fallback `localStorage`.
- Đã cấu hình sẵn `vercel.json` cho static SPA routing trên Vercel và GitHub Actions (`.github/workflows/ci.yml`) để kiểm tra `npm run build` tự động trên mỗi Pull Request vào `main`.
