import { createContext, useContext, useState } from "react";
import { INITIAL_MERCH, INITIAL_MEMBERS, INITIAL_PRICES } from "../data/initialData";

const AppContext = createContext(null);

// Sample seed orders so admin panel has something to show on first load
const SEED_ORDERS = [
  {
    id: "ORD-1001",
    date: "2026-06-10",
    customer: { name: "Bola Adeyemi", email: "bola@example.com", phone: "08055667788" },
    items: [
      { id: 1, name: "SwiftSwing Classic Tee", image: "👕", price: 4500, qty: 2, size: "L" },
      { id: 5, name: "Tennis Wristband Set", image: "🎽", price: 1500, qty: 1, size: "One Size" },
    ],
    total: 10500,
    status: "delivered",
  },
  {
    id: "ORD-1002",
    date: "2026-06-18",
    customer: { name: "Ngozi Okafor", email: "ngozi@example.com", phone: "07011223344" },
    items: [
      { id: 4, name: "SwiftSwing Hoodie", image: "🧥", price: 9500, qty: 1, size: "M" },
    ],
    total: 9500,
    status: "processing",
  },
  {
    id: "ORD-1003",
    date: "2026-06-24",
    customer: { name: "Emeka Nwosu", email: "emeka2@example.com", phone: "09012345678" },
    items: [
      { id: 6, name: "Pro Racket Bag", image: "🎒", price: 15000, qty: 1, size: "N/A" },
      { id: 2, name: "Pro Training Cap", image: "🧢", price: 3200, qty: 1, size: "One Size" },
    ],
    total: 18200,
    status: "pending",
  },
];

export function AppProvider({ children }) {
  const [merch, setMerch]     = useState(INITIAL_MERCH);
  const [members, setMembers] = useState(INITIAL_MEMBERS);
  const [prices, setPrices]   = useState(INITIAL_PRICES);
  const [cart, setCart]       = useState([]);
  const [orders, setOrders]   = useState(SEED_ORDERS);
  const [toast, setToast]     = useState(null);

  const showToast = (msg, type = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3200);
  };

  // Cart — items carry a `size` field set at add-to-cart time
  const addToCart = (item) => {
    // item should include { ...product, size }
    setCart((c) => {
      const key = `${item.id}-${item.size}`;
      const existing = c.find((x) => `${x.id}-${x.size}` === key);
      if (existing) {
        return c.map((x) => `${x.id}-${x.size}` === key ? { ...x, qty: x.qty + 1 } : x);
      }
      return [...c, { ...item, qty: 1 }];
    });
    showToast(`${item.name} (${item.size}) added to cart!`);
  };

  const removeFromCart = (id, size) =>
    setCart((c) => c.filter((x) => !(x.id === id && x.size === size)));

  const clearCart = () => setCart([]);

  const cartCount = cart.reduce((s, x) => s + x.qty, 0);
  const cartTotal = cart.reduce((s, x) => s + x.price * x.qty, 0);

  // Place an order — called from CartDrawer after customer fills in details
  const placeOrder = (customerInfo) => {
    const newOrder = {
      id: `ORD-${1004 + orders.length}`,
      date: new Date().toISOString().slice(0, 10),
      customer: customerInfo,
      items: cart.map((i) => ({ ...i })),
      total: cartTotal,
      status: "pending",
    };
    setOrders((o) => [newOrder, ...o]);
    clearCart();
    showToast("Order placed! We'll be in touch soon 🎾");
    return newOrder;
  };

  const updateOrderStatus = (orderId, status) => {
    setOrders((o) => o.map((x) => x.id === orderId ? { ...x, status } : x));
    showToast("Order status updated");
  };

  // Members CRUD
  const saveMember = (m) => {
    if (m.id && members.find((x) => x.id === m.id)) {
      setMembers((ms) => ms.map((x) => (x.id === m.id ? m : x)));
    } else {
      setMembers((ms) => [
        ...ms,
        { ...m, id: Date.now(), joinDate: new Date().toISOString().slice(0, 10), status: "active" },
      ]);
    }
    showToast("Member saved successfully!");
  };
  const deleteMember = (id) => {
    setMembers((ms) => ms.filter((x) => x.id !== id));
    showToast("Member removed", "info");
  };

  // Merch CRUD
  const saveMerchItem = (item) => {
    if (item.id && merch.find((x) => x.id === item.id)) {
      setMerch((ms) => ms.map((x) => (x.id === item.id ? item : x)));
    } else {
      setMerch((ms) => [...ms, { ...item, id: Date.now() }]);
    }
    showToast("Merch item saved!");
  };
  const deleteMerchItem = (id) => {
    setMerch((ms) => ms.filter((x) => x.id !== id));
    showToast("Item removed", "info");
  };

  // Prices CRUD
  const savePrice = (key, updated) => {
    setPrices((p) => ({ ...p, [key]: updated }));
    showToast("Pricing updated!");
  };

  return (
    <AppContext.Provider value={{
      merch, members, prices, cart, orders, toast,
      showToast,
      addToCart, removeFromCart, clearCart, placeOrder,
      cartCount, cartTotal,
      saveMember, deleteMember,
      saveMerchItem, deleteMerchItem,
      savePrice,
      updateOrderStatus,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
