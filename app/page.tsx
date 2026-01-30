"use client";

import { useStore } from "@/lib/store";
import type { DateRangeFilter } from "@/lib/types";
import { formatCurrency, isDateInRange } from "@/lib/utils";
import Link from "next/link";
import { useMemo, useState } from "react";
import { Nav } from "./components/Nav";

export default function DashboardPage() {
  const { transactions, getCategory } = useStore();
  const [range, setRange] = useState<DateRangeFilter>("month");

  const stats = useMemo(() => {
    const filtered = transactions.filter((t) => isDateInRange(t.date, range));
    const income = filtered
      .filter((t) => t.type === "income")
      .reduce((s, t) => s + t.amount, 0);
    const expense = filtered
      .filter((t) => t.type === "expense")
      .reduce((s, t) => s + t.amount, 0);
    return { income, expense, balance: income - expense, count: filtered.length };
  }, [transactions, range]);

  const tabs: { value: DateRangeFilter; label: string }[] = [
    { value: "day", label: "Hôm nay" },
    { value: "week", label: "7 ngày" },
    { value: "month", label: "Tháng này" },
  ];

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
      <Nav />
      <main className="mx-auto max-w-4xl px-4 py-8">
        <h1 className="mb-6 text-2xl font-bold text-zinc-900 dark:text-zinc-100">
          Dashboard
        </h1>

        <div className="mb-6 flex gap-2 rounded-lg bg-zinc-200/60 p-1 dark:bg-zinc-800/60">
          {tabs.map((tab) => (
            <button
              key={tab.value}
              onClick={() => setRange(tab.value)}
              className={`flex-1 rounded-md px-4 py-2 text-sm font-medium transition-colors ${range === tab.value
                  ? "bg-white text-zinc-900 shadow dark:bg-zinc-700 dark:text-zinc-100"
                  : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
                }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-5 dark:border-emerald-900/50 dark:bg-emerald-950/40">
            <p className="text-sm font-medium text-emerald-700 dark:text-emerald-400">
              Thu nhập
            </p>
            <p className="mt-1 text-xl font-bold text-emerald-800 dark:text-emerald-300">
              {formatCurrency(stats.income)}
            </p>
          </div>
          <div className="rounded-xl border border-rose-200 bg-rose-50 p-5 dark:border-rose-900/50 dark:bg-rose-950/40">
            <p className="text-sm font-medium text-rose-700 dark:text-rose-400">
              Chi tiêu
            </p>
            <p className="mt-1 text-xl font-bold text-rose-800 dark:text-rose-300">
              {formatCurrency(stats.expense)}
            </p>
          </div>
          <div className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
            <p className="text-sm font-medium text-zinc-600 dark:text-zinc-400">
              Cân đối
            </p>
            <p
              className={`mt-1 text-xl font-bold ${stats.balance >= 0
                  ? "text-emerald-600 dark:text-emerald-400"
                  : "text-rose-600 dark:text-rose-400"
                }`}
            >
              {formatCurrency(stats.balance)}
            </p>
          </div>
        </div>

        <div className="mt-8 rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
          <h2 className="mb-4 text-lg font-semibold text-zinc-900 dark:text-zinc-100">
            Tóm tắt ({stats.count} giao dịch)
          </h2>
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            Trong khoảng thời gian đã chọn: thu {formatCurrency(stats.income)},
            chi {formatCurrency(stats.expense)}. Cân đối{" "}
            {stats.balance >= 0 ? "dương" : "âm"}{" "}
            {formatCurrency(Math.abs(stats.balance))}.
          </p>
          <Link
            href="/transactions"
            className="mt-4 inline-block rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
          >
            Xem tất cả giao dịch →
          </Link>
        </div>
      </main>
    </div>
  );
}
