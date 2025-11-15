// cartHelpers.js
import AsyncStorage from "@react-native-async-storage/async-storage";


const getCartKey = async () => {
  // Suppose you stored user info (id, email) in AsyncStorage after login
  const userData = await AsyncStorage.getItem("user");
  const user = JSON.parse(userData);
  return user ? `cart_${user.id}` : "cart_guest";
};

export const getCart = async () => {
  const key = await getCartKey();
  const data = await AsyncStorage.getItem(key);
  return data ? JSON.parse(data) : [];
};

export const addToCart = async (item) => {
  const key = await getCartKey();
  const existing = await getCart();
  const index = existing.findIndex((i) => i.id === item.id);

  if (index >= 0) {
    existing[index].qty += 1;
  } else {
    existing.push({ ...item, qty: 1 });
  }

  await AsyncStorage.setItem(key, JSON.stringify(existing));
  return existing;
};

export const updateQty = async (id, qty) => {
  const key = await getCartKey();
  const cart = await getCart();
  const updated = cart.map((i) => (i.id === id ? { ...i, qty } : i));
  await AsyncStorage.setItem(key, JSON.stringify(updated));
  return updated;
};

export const removeItem = async (id) => {
  const key = await getCartKey();
  const cart = await getCart();
  const updated = cart.filter((i) => i.id !== id);
  await AsyncStorage.setItem(key, JSON.stringify(updated));
  return updated;
};

export const clearCart = async () => {
  const key = await getCartKey();
  await AsyncStorage.removeItem(key);
};
