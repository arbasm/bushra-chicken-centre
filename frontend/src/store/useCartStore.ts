import { create } from 'zustand';

interface CartItem {
    _id: string;
    name: string;
    price: number;
    unit: string;
    quantity: number;
    image: string;
}

interface CartStore {
    items: CartItem[];
    addItem: (product: any, quantity: number) => void;
    removeItem: (productId: string) => void;
    clearCart: () => void;
    total: number;
}

export const useCartStore = create<CartStore>((set) => ({
    items: [],
    total: 0,
    addItem: (product, quantity) => set((state) => {
        const existingItem = state.items.find((item) => item._id === product._id);
        let newItems;
        if (existingItem) {
            newItems = state.items.map((item) =>
                item._id === product._id ? { ...item, quantity: item.quantity + quantity } : item
            );
        } else {
            newItems = [...state.items, { ...product, quantity }];
        }
        const newTotal = newItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
        return { items: newItems, total: newTotal };
    }),
    removeItem: (productId) => set((state) => {
        const newItems = state.items.filter((item) => item._id !== productId);
        const newTotal = newItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
        return { items: newItems, total: newTotal };
    }),
    clearCart: () => set({ items: [], total: 0 }),
}));
