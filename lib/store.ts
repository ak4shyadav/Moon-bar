import { create } from "zustand";
import { persist } from "zustand/middleware";
import { CartItem, Order } from "./data";

interface CartStore {
    items: CartItem[];
    addItem: (item: CartItem) => void;
    removeItem: (id: string) => void;
    updateQuantity: (id: string, quantity: number) => void;
    clearCart: () => void;
    total: number;
}

interface AuthStore {
    user: { id: string; email: string; role: "admin" | "customer" } | null;
    login: (email: string, password: string) => Promise<boolean>;
    logout: () => void;
}

export const useCart = create<CartStore>()(
    persist(
        (set, get) => ({
            items: [],
            total: 0,
            addItem: (item) => {
                const items = get().items;
                const existing = items.find((i) => i.id === item.id);
                if (existing) {
                    existing.quantity += item.quantity;
                    set({ items: [...items], total: calculateTotal(items) });
                } else {
                    set({ items: [...items, item], total: calculateTotal([...items, item]) });
                }
            },
            removeItem: (id) => {
                const items = get().items.filter((i) => i.id !== id);
                set({ items, total: calculateTotal(items) });
            },
            updateQuantity: (id, quantity) => {
                const items = get().items.map((i) =>
                    i.id === id ? { ...i, quantity } : i
                );
                set({ items, total: calculateTotal(items) });
            },
            clearCart: () => set({ items: [], total: 0 }),
        }),
        { name: "moonbar-cart" }
    )
);

const calculateTotal = (items: CartItem[]) => {
    return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
};

export const useAuth = create<AuthStore>()(
    persist(
        (set) => ({
            user: null,
            login: async (email, password) => {
                // Mock authentication
                if (email === "admin@moonbar.com" && password === "admin123") {
                    set({ user: { id: "1", email, role: "admin" } });
                    return true;
                }
                if (email.includes("@") && password.length > 5) {
                    set({ user: { id: Math.random().toString(), email, role: "customer" } });
                    return true;
                }
                return false;
            },
            logout: () => set({ user: null }),
        }),
        { name: "moonbar-auth" }
    )
);