import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function UserOrdersShow() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const userData = await AsyncStorage.getItem("user");
      const user = userData ? JSON.parse(userData) : null;

      if (!user || !user.id) {
        alert("Please login to view your orders!");
        setLoading(false);
        return;
      }

      console.log("Fetching orders for user:", user.id);

      const response = await fetch(
        `http://192.168.100.8:5000/api/userorders/${user.id}`
      );
      const text = await response.text();

      try {
        const data = JSON.parse(text);
        setOrders(Array.isArray(data) ? data : []);
      } catch (e) {
        console.error("Invalid JSON response:", text);
        alert("Server error! Please try again later.");
      }
    } catch (err) {
      console.error("Error fetching orders:", err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#1e3a8a" />
        <Text>Loading your orders...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>📦 My Orders</Text>

      {orders.length === 0 ? (
        <Text style={styles.empty}>No orders found!</Text>
      ) : (
        orders.map((order) => (
          <View key={order.order_id} style={styles.card}>
            <View style={styles.orderHeader}>
              <Text style={styles.orderId}>Order #{order.order_id}</Text>
              <Text
                style={[
                  styles.status,
                  {
                    color:
                      order.status === "accepted"
                        ? "#16a34a"
                        : order.status === "rejected"
                        ? "#dc2626"
                        : "#eab308",
                  },
                ]}
              >
                {order.status.toUpperCase()}
              </Text>
            </View>

            <Text style={styles.date}>
              📅 {new Date(order.created_at).toLocaleString()}
            </Text>

            <Text style={styles.sectionTitle}>Medicines:</Text>
            {order.medicines.map((m, idx) => (
              <View key={idx} style={styles.medicineItem}>
                <Text style={styles.medicineName}>
                  Medicine #{m.medicine_id}
                </Text>
                <Text style={styles.medicineQty}>x{m.qty}</Text>
                <Text style={styles.medicinePrice}>Rs.{m.price}</Text>
              </View>
            ))}

            <View style={styles.footer}>
              <Text style={styles.total}>💰 Total: Rs.{order.total}</Text>
              <Text style={styles.address}>📍 {order.address}</Text>
              <Text style={styles.phone}>📞 {order.phone}</Text>
            </View>
          </View>
        ))
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { backgroundColor: "#f9fafb", flex: 1, padding: 14 },
  header: {
    fontSize: 26,
    fontWeight: "900",
    textAlign: "center",
    marginBottom: 20,
    color: "#1e3a8a",
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 18,
    padding: 16,
    marginBottom: 20,
    elevation: 5,
    shadowColor: "#000",
  },
  orderHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  orderId: { fontSize: 20, fontWeight: "bold", color: "#1e3a8a" },
  date: { fontSize: 14, color: "#6b7280", marginBottom: 8 },
  status: { fontSize: 16, fontWeight: "bold" },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    marginTop: 8,
    marginBottom: 4,
    color: "#111827",
  },
  medicineItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "#f3f4f6",
    padding: 8,
    borderRadius: 10,
    marginBottom: 5,
  },
  medicineName: { fontSize: 15, color: "#111827" },
  medicineQty: { fontSize: 15, fontWeight: "bold", color: "#2563eb" },
  medicinePrice: { fontSize: 15, fontWeight: "bold", color: "#16a34a" },
  total: { fontSize: 17, fontWeight: "bold", color: "#000", marginTop: 8 },
  address: { fontSize: 15, color: "#6b7280", marginTop: 4 },
  phone: { fontSize: 15, color: "#6b7280", marginBottom: 4 },
  empty: {
    textAlign: "center",
    fontSize: 18,
    color: "#6b7280",
    marginTop: 50,
  },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
});
