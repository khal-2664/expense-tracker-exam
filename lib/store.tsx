"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { DUMMY_CATEGORIES, DUMMY_TRANSACTIONS, STORAGE_KEYS } from "./data";
import type { Category, Transaction } from "./types";

interface StoreContextValue {
  transactions: Transaction[];
  categories: Category[];
  addTransaction: (t: Omit<Transaction, "id" | "createdAt">) => void;
  deleteTransaction: (id: string) => void;
  getCategory: (id: string) => Category | undefined;
}

const StoreContext = createContext<StoreContextValue | null>(null);

function loadTransactions(): Transaction[] {
  if (typeof window === "undefined") return DUMMY_TRANSACTIONS;
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.transactions);
    if (raw) {
      const parsed = JSON.parse(raw) as Transaction[];
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch {
    // ignore
  }
  return DUMMY_TRANSACTIONS;
}

function saveTransactions(transactions: Transaction[]) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEYS.transactions, JSON.stringify(transactions));
  } catch {
    // ignore
  }
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setTransactions(loadTransactions());
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) saveTransactions(transactions);
  }, [transactions, hydrated]);

  const addTransaction = useCallback((t: Omit<Transaction, "id" | "createdAt">) => {
    const newT: Transaction = {
      ...t,
      id: "tx-" + Date.now(),
      createdAt: new Date().toISOString(),
    };
    setTransactions((prev) => [newT, ...prev]);
  }, []);

  const deleteTransaction = useCallback((id: string) => {
    setTransactions((prev) => prev.filter((x) => x.id !== id));
  }, []);

  const getCategory = useCallback((id: string) => {
    return DUMMY_CATEGORIES.find((c) => c.id === id);
  }, []);

  const value = useMemo(
    () => ({
      transactions,
      categories: DUMMY_CATEGORIES,
      addTransaction,
      deleteTransaction,
      getCategory,
    }),
    [transactions, addTransaction, deleteTransaction, getCategory]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used within StoreProvider");
  return ctx;
}
