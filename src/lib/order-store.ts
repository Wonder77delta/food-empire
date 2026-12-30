import { useEffect, useState } from "react";
import { create } from "zustand";
import { persist } from "zustand/middleware";

export type OrderLine = {
  lineId: string;
  slug: string;
  name: string;
  image: string;
  quantity: number;
  notes: string;
};

type OrderState = {
  lines: OrderLine[];
  addLine: (line: Omit<OrderLine, "lineId">) => void;
  setQuantity: (lineId: string, quantity: number) => void;
  setNotes: (lineId: string, notes: string) => void;
  removeLine: (lineId: string) => void;
  clear: () => void;
};

function clampQty(value: number) {
  if (!Number.isFinite(value)) return 1;
  return Math.max(1, Math.min(20, Math.round(value)));
}

function nextId() {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) return crypto.randomUUID();
  return `line-${Date.now()}`;
}

export const useOrder = create<OrderState>()(
  persist(
    (set) => ({
      lines: [],
      addLine: (line) =>
        set((state) => {
          const notes = line.notes.trim();
          const match = state.lines.find((item) => item.slug === line.slug && item.notes.trim() === notes);
          if (match) {
            return {
              lines: state.lines.map((item) =>
                item.lineId === match.lineId
                  ? { ...item, quantity: clampQty(item.quantity + line.quantity) }
                  : item,
              ),
            };
          }
          return {
            lines: [...state.lines, { ...line, notes, quantity: clampQty(line.quantity), lineId: nextId() }],
          };
        }),
      setQuantity: (lineId, quantity) =>
        set((state) => ({
          lines: state.lines.map((item) =>
            item.lineId === lineId ? { ...item, quantity: clampQty(quantity) } : item,
          ),
        })),
      setNotes: (lineId, notes) =>
        set((state) => ({
          lines: state.lines.map((item) => (item.lineId === lineId ? { ...item, notes } : item)),
        })),
      removeLine: (lineId) => set((state) => ({ lines: state.lines.filter((item) => item.lineId !== lineId) })),
      clear: () => set({ lines: [] }),
    }),
    { name: "food-empire-order", skipHydration: true },
  ),
);

export function useOrderReady() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (useOrder.persist.hasHydrated()) {
      setReady(true);
      return;
    }
    const unsub = useOrder.persist.onFinishHydration(() => setReady(true));
    void useOrder.persist.rehydrate();
    return unsub;
  }, []);
  return ready;
}

export function useOrderCount() {
  const ready = useOrderReady();
  const count = useOrder((state) => state.lines.reduce((sum, line) => sum + line.quantity, 0));
  return ready ? count : 0;
}
