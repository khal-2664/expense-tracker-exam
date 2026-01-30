import type { Category, Transaction } from "./types";

export const DUMMY_CATEGORIES: Category[] = [
  { id: "cat-1", name: "Lương", type: "income", color: "#22c55e" },
  { id: "cat-2", name: "Thưởng", type: "income", color: "#3b82f6" },
  { id: "cat-3", name: "Đầu tư", type: "income", color: "#8b5cf6" },
  { id: "cat-4", name: "Ăn uống", type: "expense", color: "#f59e0b" },
  { id: "cat-5", name: "Di chuyển", type: "expense", color: "#ef4444" },
  { id: "cat-6", name: "Mua sắm", type: "expense", color: "#ec4899" },
  { id: "cat-7", name: "Hóa đơn", type: "expense", color: "#14b8a6" },
  { id: "cat-8", name: "Giải trí", type: "expense", color: "#6366f1" },
];

const today = new Date();
function dateStr(d: Date) {
  return d.toISOString().split("T")[0];
}

export const DUMMY_TRANSACTIONS: Transaction[] = (() => {
  const d = (n: number) => {
    const x = new Date(today);
    x.setDate(x.getDate() - n);
    return dateStr(x);
  };
  const dt = (n: number) => {
    const x = new Date(today);
    x.setDate(x.getDate() - n);
    return x.toISOString();
  };
  return [
    { id: "t1", amount: 25000000, type: "income", categoryId: "cat-1", note: "Lương tháng 1", date: d(25), createdAt: dt(25) },
    { id: "t2", amount: 2000000, type: "income", categoryId: "cat-2", note: "Thưởng Tết", date: d(20), createdAt: dt(20) },
    { id: "t3", amount: 150000, type: "expense", categoryId: "cat-4", note: "Cơm trưa", date: d(2), createdAt: dt(2) },
    { id: "t4", amount: 45000, type: "expense", categoryId: "cat-4", note: "Cà phê", date: d(1), createdAt: dt(1) },
    { id: "t5", amount: 50000, type: "expense", categoryId: "cat-5", note: "Grab đi làm", date: d(3), createdAt: dt(3) },
    { id: "t6", amount: 350000, type: "expense", categoryId: "cat-6", note: "Mua áo", date: d(15), createdAt: dt(15) },
    { id: "t7", amount: 500000, type: "expense", categoryId: "cat-7", note: "Tiền điện", date: d(10), createdAt: dt(10) },
    { id: "t8", amount: 200000, type: "expense", categoryId: "cat-8", note: "Xem phim", date: d(5), createdAt: dt(5) },
    { id: "t9", amount: 800000, type: "income", categoryId: "cat-3", note: "Lãi cổ phiếu", date: d(12), createdAt: dt(12) },
    { id: "t10", amount: 120000, type: "expense", categoryId: "cat-4", note: "Bún bò", date: d(0), createdAt: dt(0) },
  ];
})();

export const STORAGE_KEYS = {
  transactions: "expense-tracker-transactions",
  categories: "expense-tracker-categories",
} as const;
