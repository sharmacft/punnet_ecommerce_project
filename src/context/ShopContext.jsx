import { currency, legacyUsdToInr } from '../data/pricing';
import { createContext, useContext, useEffect, useState } from 'react';

const ShopContext = createContext();

function readList(storageName, key) {
  try {
    const value = JSON.parse(window[storageName].getItem(key));
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}

function saveList(storageName, key, value) {
  try {
    window[storageName].setItem(key, JSON.stringify(value));
  } catch {
    // Shopping still works in memory when browser storage is disabled.
  }
}

export function ShopProvider({ children }) {
  const [cart, setCart] = useState(() => readList('localStorage', 'kind-cart').map(item => (
    item.currency === currency ? item : { ...item, currency, price: legacyUsdToInr(item.price) }
  )));
  const [wishlist, setWishlist] = useState(() => readList('localStorage', 'kind-wishlist'));
  const [orders, setOrders] = useState(() => readList('sessionStorage', 'kind-demo-orders').map(order => (
    order.currency === currency ? order : { ...order, currency, total: legacyUsdToInr(order.total) }
  )));
  useEffect(() => saveList('localStorage', 'kind-cart', cart), [cart]);
  useEffect(() => saveList('localStorage', 'kind-wishlist', wishlist), [wishlist]);
  useEffect(() => saveList('sessionStorage', 'kind-demo-orders', orders), [orders]);

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const add = (product, qty = 1) => setCart(items => items.some(item => item.id === product.id)
    ? items.map(item => item.id === product.id ? { ...item, qty: item.qty + qty } : item)
    : [...items, { ...product, currency, qty }]);
  const update = (id, qty) => setCart(items => items
    .map(item => item.id === id ? { ...item, qty } : item).filter(item => item.qty > 0));
  const toggle = id => setWishlist(items => items.includes(id) ? items.filter(item => item !== id) : [...items, id]);

  function placeDemoOrder() {
    const order = {
      id: crypto.randomUUID(),
      date: new Date().toISOString(),
      total,
      currency,
      items: cart.map(({ id, name, qty }) => ({ id, name, qty })),
    };
    setOrders(previous => [order, ...previous]);
    setCart([]);
  }

  return (
    <ShopContext.Provider value={{ cart, wishlist, orders, add, update, toggle, total, placeDemoOrder }}>
      {children}
    </ShopContext.Provider>
  );
}

export const useShop = () => useContext(ShopContext);
