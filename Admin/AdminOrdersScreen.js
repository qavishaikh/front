// AdminOrdersScreen.js
import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
} from "react-native";

export default function AdminOrdersScreen() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const response = await fetch("http://192.168.100.8:5000/api/adminorders");
      const text = await response.text();

      let data = [];
      try {
        data = JSON.parse(text);
      } catch (e) {
        console.error("Invalid JSON response:", text);
        Alert.alert("Error", "Invalid response from server");
      }

      // Frontend parse (backend already sends medicine names)
      const parsedOrders = data.map((order) => {
        let meds = [];
        if (order.medicines) {
          if (typeof order.medicines === "string") {
            try {
              meds = JSON.parse(order.medicines);
            } catch (e) {
              console.error("Error parsing medicines for order:", order.id, order.medicines);
              meds = [];
            }
          } else if (Array.isArray(order.medicines)) {
            meds = order.medicines;
          }
        }
        return { ...order, medicines: meds };
      });

      setOrders(parsedOrders);
    } catch (err) {
      console.error("Error fetching admin orders:", err);
      Alert.alert("Error", "Failed to fetch orders");
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (orderId, status) => {
    try {
      const response = await fetch(
        `http://192.168.100.8:5000/api/adminorders/${orderId}`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ status }),
        }
      );
      const result = await response.json();
      console.log(result);

      setOrders((prev) =>
        prev.map((order) =>
          order.id === orderId ? { ...order, status } : order
        )
      );

      Alert.alert("Success", `Order ${orderId} ${status}`);
    } catch (err) {
      console.error("Error updating status:", err);
      Alert.alert("Error", "Failed to update status");
    }
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#1e3a8a" />
        <Text>Loading orders...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>📦 All Orders</Text>

      {orders.length === 0 ? (
        <Text style={styles.empty}>No orders found!</Text>
      ) : (
        orders.map((order) => {
          const totalPrice = order.medicines.reduce(
            (sum, m) => sum + (m.price || 0) * (m.qty || 1),
            0
          );

          return (
            <View
              key={order.id}
              style={[
                styles.card,
                order.status === "accepted"
                  ? { borderColor: "#16a34a", borderWidth: 2 }
                  : order.status === "rejected"
                  ? { borderColor: "#dc2626", borderWidth: 2 }
                  : {},
              ]}
            >
              {/* Status message */}
              {order.status === "accepted" && (
                <Text style={styles.statusMessage}>✅ This order has been accepted</Text>
              )}
              {order.status === "rejected" && (
                <Text style={styles.statusMessage}>❌ This order has been rejected</Text>
              )}

              {/* Order Info */}
              <Text style={styles.orderId}>Order #{order.id}</Text>
              <Text>User ID: {order.user_id}</Text>
              <Text>📅 {new Date(order.created_at).toLocaleString()}</Text>
              <Text>📍 {order.address}</Text>
              <Text>📞 {order.phone}</Text>

              {/* Medicines */}
              <Text style={styles.sectionTitle}>Medicines:</Text>
              {order.medicines.length === 0 ? (
                <Text style={{ color: "#6b7280" }}>No medicines found</Text>
              ) : (
                <>
                  {order.medicines.map((m, idx) => (
                    <View key={idx} style={styles.medicineItem}>
                      {/* ✅ Show medicine name */}
                      <Text>{m.name || `Medicine #${m.medicine_id}`}</Text>
                      <Text>x{m.qty}</Text>
                      <Text>Rs.{m.price}</Text>
                    </View>
                  ))}
                  <Text style={styles.totalPrice}>💰 Total: Rs.{totalPrice}</Text>
                </>
              )}

              {/* Accept / Reject buttons */}
              {order.status === "pending" && (
                <View style={styles.buttonsRow}>
                  <TouchableOpacity
                    style={[styles.button, { backgroundColor: "#16a34a" }]}
                    onPress={() => updateStatus(order.id, "accepted")}
                  >
                    <Text style={styles.buttonText}>Accept</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[styles.button, { backgroundColor: "#dc2626" }]}
                    onPress={() => updateStatus(order.id, "rejected")}
                  >
                    <Text style={styles.buttonText}>Reject</Text>
                  </TouchableOpacity>
                </View>
              )}
            </View>
          );
        })
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 12, backgroundColor: "#f9fafb" },
  header: { fontSize: 24, fontWeight: "700", marginBottom: 12, textAlign: "center", color: "#1e3a8a" },
  card: {
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 12,
    marginBottom: 12,
    elevation: 3,
    shadowColor: "#000",
  },
  orderId: { fontSize: 18, fontWeight: "bold", marginBottom: 4 },
  sectionTitle: { fontWeight: "700", marginTop: 6, marginBottom: 4 },
  medicineItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "#f3f4f6",
    padding: 6,
    borderRadius: 8,
    marginBottom: 4,
  },
  totalPrice: { fontWeight: "700", textAlign: "right", marginTop: 4 },
  buttonsRow: { flexDirection: "row", justifyContent: "space-between", marginTop: 8 },
  button: { flex: 1, padding: 8, borderRadius: 8, marginHorizontal: 4 },
  buttonText: { color: "#fff", fontWeight: "700", textAlign: "center" },
  empty: { textAlign: "center", marginTop: 50, fontSize: 16, color: "#6b7280" },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  statusMessage: {
    fontWeight: "700",
    fontSize: 16,
    marginBottom: 6,
    color: "#1e3a8a",
  },
});
