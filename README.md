# Expense Tracker – Quản lý chi tiêu cá nhân

Ứng dụng theo dõi thu/chi, phân loại và báo cáo chi tiêu theo ngày/tuần/tháng. Dùng Next.js, TypeScript, dummy data, chạy local.

## Tính năng

- **Dashboard**: Xem tổng thu nhập, chi tiêu, cân đối theo **Hôm nay** / **7 ngày** / **Tháng này**
- **Giao dịch**: Tạo giao dịch thu/chi, gắn danh mục (Category), ghi chú, ngày
- **Lọc & tìm kiếm**: Lọc theo loại (thu/chi), theo danh mục; tìm theo ghi chú hoặc tên danh mục
- **Export CSV**: Xuất danh sách giao dịch (đã lọc) ra file CSV
- **Lưu local**: Dữ liệu lưu trong `localStorage`, khởi tạo bằng dummy data nếu chưa có

## Công nghệ

- **Next.js 16** (App Router)
- **TypeScript**
- **Tailwind CSS 4**
- Dummy data, không backend DB

## Chạy local

```bash
npm install
npm run dev
```

Mở [http://localhost:3000](http://localhost:3000).

- **Dashboard**: [http://localhost:3000](http://localhost:3000)
- **Giao dịch**: [http://localhost:3000/transactions](http://localhost:3000/transactions)

## Cấu trúc chính

- `app/page.tsx` – Trang Dashboard (thống kê theo ngày/tuần/tháng)
- `app/transactions/page.tsx` – Trang danh sách giao dịch, thêm mới, lọc, tìm kiếm, export CSV
- `app/components/Nav.tsx` – Thanh điều hướng
- `lib/types.ts` – Kiểu `Transaction`, `Category`, `DateRangeFilter`
- `lib/data.ts` – Dummy categories và transactions
- `lib/store.tsx` – Context + localStorage cho danh sách giao dịch
- `lib/utils.ts` – `formatCurrency`, `formatDate`, `getDateRange`, `isDateInRange`, `exportToCSV`

## Dummy data

- **Danh mục**: Lương, Thưởng, Đầu tư (thu); Ăn uống, Di chuyển, Mua sắm, Hóa đơn, Giải trí (chi)
- **Giao dịch**: ~10 giao dịch mẫu với ngày trong vòng 30 ngày gần đây

Lần đầu mở app sẽ load dummy data; thêm/xóa giao dịch được lưu vào `localStorage` và giữ khi refresh.
