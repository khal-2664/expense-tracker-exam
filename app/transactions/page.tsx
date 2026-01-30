"use client";

import { useStore } from "@/lib/store";
import type { Transaction as T, TransactionType } from "@/lib/types";
import { exportToCSV, formatCurrency, formatDate } from "@/lib/utils";
import { useMemo, useState } from "react";
import { Nav } from "../components/Nav";

export default function TransactionsPage() {
  const { transactions, categories, addTransaction, deleteTransaction, getCategory } =
    useStore();
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState<TransactionType | "">("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(() => {
    const expense = categories.filter((c) => c.type === "expense")[0];
    return {
      amount: "",
      type: "expense" as TransactionType,
      categoryId: expense?.id ?? "",
      note: "",
      date: new Date().toISOString().split("T")[0],
    };
  });

  const filtered = useMemo(() => {
    let list = [...transactions];
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      list = list.filter(
        (t) =>
          t.note.toLowerCase().includes(q) ||
          getCategory(t.categoryId)?.name.toLowerCase().includes(q)
      );
    }
    if (typeFilter) list = list.filter((t) => t.type === typeFilter);
    if (categoryFilter) list = list.filter((t) => t.categoryId === categoryFilter);
    return list.sort(
      (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
    );
  }, [transactions, search, typeFilter, categoryFilter, getCategory]);

  const incomeCategories = useMemo(
    () => categories.filter((c) => c.type === "income"),
    [categories]
  );
  const expenseCategories = useMemo(
    () => categories.filter((c) => c.type === "expense"),
    [categories]
  );
  const formCategories = form.type === "income" ? incomeCategories : expenseCategories;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const amount = parseInt(form.amount.replace(/\D/g, ""), 10);
    if (!amount || !form.categoryId) return;
    addTransaction({
      amount,
      type: form.type,
      categoryId: form.categoryId,
      note: form.note.trim() || "Không ghi chú",
      date: form.date,
    });
    setForm({
      amount: "",
      type: "expense",
      categoryId: expenseCategories[0]?.id ?? "",
      note: "",
      date: new Date().toISOString().split("T")[0],
    });
    setShowForm(false);
  };

  const handleExportCSV = () => {
    const headers = ["Ngày", "Loại", "Danh mục", "Số tiền", "Ghi chú"];
    const rows = filtered.map((t) => {
      const cat = getCategory(t.categoryId);
      return [
        formatDate(t.date),
        t.type === "income" ? "Thu" : "Chi",
        cat?.name ?? "",
        t.amount,
        t.note,
      ];
    });
    exportToCSV(
      headers,
      rows,
      `expense-tracker-${new Date().toISOString().split("T")[0]}.csv`
    );
  };

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
      <Nav />
      <main className="mx-auto max-w-4xl px-4 py-8">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">
            Giao dịch
          </h1>
          <div className="flex gap-2">
            <button
              onClick={() => setShowForm(true)}
              className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700"
            >
              + Thêm giao dịch
            </button>
            <button
              onClick={handleExportCSV}
              className="rounded-lg border border-zinc-300 bg-white px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-50 dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-700"
            >
              Export CSV
            </button>
          </div>
        </div>

        <div className="mb-4 flex flex-wrap gap-2">
          <input
            type="text"
            placeholder="Tìm theo ghi chú, danh mục..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-100"
          />
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter((e.target.value || "") as TransactionType | "")}
            className="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-100"
          >
            <option value="">Tất cả loại</option>
            <option value="income">Thu nhập</option>
            <option value="expense">Chi tiêu</option>
          </select>
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-100"
          >
            <option value="">Tất cả danh mục</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>

        {showForm && (
          <div className="mb-6 rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
            <h2 className="mb-4 text-lg font-semibold text-zinc-900 dark:text-zinc-100">
              Thêm giao dịch
            </h2>
            <form onSubmit={handleSubmit} className="flex flex-col gap-3">
              <div>
                <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                  Loại
                </label>
                <select
                  value={form.type}
                  onChange={(e) => {
                    const type = e.target.value as TransactionType;
                    setForm((f) => ({
                      ...f,
                      type,
                      categoryId:
                        type === "income"
                          ? incomeCategories[0]?.id ?? ""
                          : expenseCategories[0]?.id ?? "",
                    }));
                  }}
                  className="mt-1 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-100"
                >
                  <option value="income">Thu nhập</option>
                  <option value="expense">Chi tiêu</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                  Danh mục
                </label>
                <select
                  value={form.categoryId}
                  onChange={(e) => setForm((f) => ({ ...f, categoryId: e.target.value }))}
                  className="mt-1 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-100"
                >
                  {formCategories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                  Số tiền (VNĐ)
                </label>
                <input
                  type="text"
                  inputMode="numeric"
                  placeholder="VD: 150000"
                  value={form.amount}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, amount: e.target.value.replace(/\D/g, "") }))
                  }
                  className="mt-1 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-100"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                  Ngày
                </label>
                <input
                  type="date"
                  value={form.date}
                  onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))}
                  className="mt-1 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-100"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                  Ghi chú
                </label>
                <input
                  type="text"
                  placeholder="Tùy chọn"
                  value={form.note}
                  onChange={(e) => setForm((f) => ({ ...f, note: e.target.value }))}
                  className="mt-1 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-100"
                />
              </div>
              <div className="flex gap-2">
                <button
                  type="submit"
                  className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700"
                >
                  Lưu
                </button>
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="rounded-lg border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-700 dark:border-zinc-600 dark:text-zinc-300"
                >
                  Hủy
                </button>
              </div>
            </form>
          </div>
        )}

        <div className="rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
          <ul className="divide-y divide-zinc-200 dark:divide-zinc-800">
            {filtered.length === 0 ? (
              <li className="px-5 py-8 text-center text-sm text-zinc-500 dark:text-zinc-400">
                Không có giao dịch nào.
              </li>
            ) : (
              filtered.map((t) => (
                <TransactionRow
                  key={t.id}
                  transaction={t}
                  categoryName={getCategory(t.categoryId)?.name ?? ""}
                  categoryColor={getCategory(t.categoryId)?.color ?? "#888"}
                  onDelete={() => deleteTransaction(t.id)}
                />
              ))
            )}
          </ul>
        </div>
      </main>
    </div>
  );
}

function TransactionRow({
  transaction,
  categoryName,
  categoryColor,
  onDelete,
}: {
  transaction: T;
  categoryName: string;
  categoryColor: string;
  onDelete: () => void;
}) {
  const isIncome = transaction.type === "income";
  return (
    <li className="flex items-center justify-between gap-4 px-5 py-3 hover:bg-zinc-50 dark:hover:bg-zinc-800/50">
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <span
            className="inline-block h-2 w-2 shrink-0 rounded-full"
            style={{ backgroundColor: categoryColor }}
          />
          <span className="font-medium text-zinc-900 dark:text-zinc-100">
            {categoryName}
          </span>
        </div>
        <p className="truncate text-sm text-zinc-500 dark:text-zinc-400">
          {transaction.note} · {formatDate(transaction.date)}
        </p>
      </div>
      <div className="flex items-center gap-2">
        <span
          className={`font-semibold ${isIncome ? "text-emerald-600 dark:text-emerald-400" : "text-rose-600 dark:text-rose-400"
            }`}
        >
          {isIncome ? "+" : "-"}
          {formatCurrency(transaction.amount)}
        </span>
        <button
          type="button"
          onClick={onDelete}
          className="rounded p-1 text-zinc-400 hover:bg-rose-100 hover:text-rose-600 dark:hover:bg-rose-900/30 dark:hover:text-rose-400"
          aria-label="Xóa"
        >
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
            />
          </svg>
        </button>
      </div>
    </li>
  );
}
