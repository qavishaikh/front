import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Modal,
  TextInput,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { getCart, updateQty, removeItem, clearCart } from "./cartHelpers";

export default function UserCart() {
  const [cart, setCart] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");

  useEffect(() => {
    loadCart();
  }, []);

  const loadCart = async () => {
    const items = await getCart();
    setCart(items);
  };

  const handleQtyChange = async (id, change) => {
    const item = cart.find((i) => i.id === id);
    if (!item) return;

    const newQty = item.qty + change;
    if (newQty < 1) return;

    const updated = await updateQty(id, newQty);
    setCart(updated);
  };

  const handleRemove = async (id) => {
    const updated = await removeItem(id);
    setCart(updated);
  };

  // ✅ Open form
  const openForm = () => {
    if (cart.length === 0) {
      Alert.alert("Cart Empty", "Your cart is empty!");
      return;
    }
    setShowForm(true);
  };

  // ✅ Place order
  const handlePlaceOrder = async () => {
    if (!address.trim() || !phone.trim()) {
      Alert.alert("Missing Info", "Please fill in both address and phone.");
      return;
    }

    try {
      const userData = await AsyncStorage.getItem("user");
      const user = userData ? JSON.parse(userData) : null;

      if (!user || !user.id) {
        Alert.alert("Login Required", "Please log in to place your order!");
        return;
      }

      const user_id = user.id;
      const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);

      const medicines = cart.map((item) => ({
        medicine_id: item.id,
        qty: item.qty,
        price: item.price,
      }));

      const response = await fetch("http://192.168.100.8:5000/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          user_id,
          total,
          medicines,
          address,
          phone,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        // ✅ Use correct clearCart function
        await clearCart();
        setCart([]);
        setAddress("");
        setPhone("");
        setShowForm(false);
        Alert.alert("✅ Success", "Order placed successfully!");
      } else {
        console.error("Order Failed:", data);
        Alert.alert("❌ Error", data.message || "Failed to place order!");
      }
    } catch (error) {
      console.error("Order Error:", error);
      Alert.alert("Error", "Something went wrong while placing your order!");
    }
  };

  const totalPrice = cart
    .reduce((sum, i) => sum + i.price * i.qty, 0)
    .toFixed(2);

  return (
    <View style={styles.container}>
      <Text style={styles.header}>🛒 My Cart</Text>

      {cart.length === 0 ? (
        <Text style={styles.empty}>Your cart is empty 😔</Text>
      ) : (
        <>
          <FlatList
            data={cart}
            keyExtractor={(item) => String(item.id)}
            renderItem={({ item }) => (
              <View style={styles.card}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.name}>{item.name}</Text>
                  <Text style={styles.price}>Rs. {item.price}</Text>
                  <Text style={styles.company}>{item.company_name}</Text>
                </View>

                <View style={styles.bottomSection}>
                  <View style={styles.qtyContainer}>
                    <TouchableOpacity
                      onPress={() => handleQtyChange(item.id, -1)}
                      style={styles.qtyBtn}
                    >
                      <Text style={styles.qtyText}>−</Text>
                    </TouchableOpacity>

                    <Text style={styles.qtyNum}>{item.qty}</Text>

                    <TouchableOpacity
                      onPress={() => handleQtyChange(item.id, +1)}
                      style={styles.qtyBtn}
                    >
                      <Text style={styles.qtyText}>+</Text>
                    </TouchableOpacity>
                  </View>

                  <TouchableOpacity
                    onPress={() => handleRemove(item.id)}
                    style={styles.removeBtn}
                  >
                    <Text style={styles.removeText}>Remove</Text>
                  </TouchableOpacity>
                </View>
              </View>
            )}
          />

          <View style={styles.totalBox}>
            <Text style={styles.totalText}>Total: Rs. {totalPrice}</Text>
            <TouchableOpacity style={styles.placeOrderBtn} onPress={openForm}>
              <Text style={styles.placeOrderText}>Place Order</Text>
            </TouchableOpacity>
          </View>
        </>
      )}

      {/* ✅ Address & Phone Modal */}
      <Modal visible={showForm} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>Enter Delivery Details</Text>

            <TextInput
              placeholder="Enter Address"
              value={address}
              onChangeText={setAddress}
              style={styles.input}
            />
            <TextInput
              placeholder="Enter Phone Number"
              value={phone}
              onChangeText={setPhone}
              keyboardType="phone-pad"
              style={styles.input}
            />

            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={[styles.modalBtn, { backgroundColor: "#16a34a" }]}
                onPress={handlePlaceOrder}
              >
                <Text style={styles.modalBtnText}>Submit</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.modalBtn, { backgroundColor: "#ef4444" }]}
                onPress={() => setShowForm(false)}
              >
                <Text style={styles.modalBtnText}>Cancel</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

// 🔹 Styles remain same
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f9fafb", padding: 16 },
  header: {
    fontSize: 22,
    fontWeight: "800",
    color: "#1e3a8a",
    marginBottom: 10,
    marginTop: 10,
    textAlign: "center",
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 14,
    marginBottom: 12,
    elevation: 3,
    height: 160,
    justifyContent: "space-between",
  },
  name: {
    fontSize: 26,
    fontWeight: "800",
    color: "#111827",
    textAlign: "center",
  },
  company: { fontSize: 17, color: "#6b7280", textAlign: "center" },
  price: {
    fontSize: 17,
    color: "#16a34a",
    fontWeight: "700",
    marginBottom: 6,
    textAlign: "center",
  },
  bottomSection: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 6,
  },
  qtyContainer: { flexDirection: "row", alignItems: "center" },
  qtyBtn: {
    backgroundColor: "#2563eb",
    width: 40,
    height: 40,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#2563eb",
    shadowOpacity: 0.3,
    marginLeft: 10,
    shadowOffset: { width: 0, height: 2 },
  },
  qtyText: { color: "#fff", fontWeight: "bold", fontSize: 28 },
  qtyNum: { marginHorizontal: 10, fontWeight: "700", fontSize: 30 },
  removeBtn: {
    backgroundColor: "#ef4444",
    paddingVertical: 10,
    paddingHorizontal: 19,
    borderRadius: 10,
    shadowColor: "#ef4444",
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 2 },
  },
  removeText: { fontSize: 18, color: "#fff", fontWeight: "700" },
  totalBox: {
    borderTopWidth: 1,
    borderColor: "#d1d5db",
    paddingTop: 10,
    marginTop: 10,
    alignItems: "center",
    marginBottom: 26,
  },
  totalText: { fontSize: 18, fontWeight: "bold", color: "#111827" },
  placeOrderBtn: {
    marginTop: 10,
    backgroundColor: "#16a34a",
    paddingVertical: 12,
    paddingHorizontal: 40,
    borderRadius: 12,
    shadowColor: "#16a34a",
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 3 },
  },
  placeOrderText: { color: "#fff", fontSize: 16, fontWeight: "700" },
  empty: {
    textAlign: "center",
    fontSize: 18,
    color: "#6b7280",
    marginTop: 50,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalBox: {
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 20,
    width: "85%",
    elevation: 5,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 12,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 10,
    marginBottom: 10,
  },
  modalButtons: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  modalBtn: {
    flex: 1,
    marginHorizontal: 5,
    padding: 10,
    borderRadius: 8,
    alignItems: "center",
  },
  modalBtnText: { color: "#fff", fontWeight: "700", fontSize: 16 },
});
