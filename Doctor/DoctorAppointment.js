// DoctorAppointment.js
import React, { useEffect, useState, useCallback } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ActivityIndicator,
  RefreshControl,
} from "react-native";
import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";

const API_BASE = "http://192.168.100.8:5000/api"; // ✅ your backend base URL

export default function DoctorAppointment() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [doctorName, setDoctorName] = useState(null);

  // ✅ Load logged-in doctor from AsyncStorage
  const loadDoctor = async () => {
    try {
      const raw = await AsyncStorage.getItem("user");
      if (raw) {
        const user = JSON.parse(raw);
        setDoctorName(
          user.name ||
            user.fullName ||
            user.email?.split("@")[0] ||
            "Doctor"
        );
      }
    } catch (error) {
      console.log("Error loading doctor:", error);
    }
  };

  // ✅ Fetch appointments from backend
  const fetchAppointments = useCallback(async () => {
    try {
      if (!refreshing) setLoading(true);
      const res = await axios.get(`${API_BASE}/doctorappointments`);
      let data = Array.isArray(res.data) ? res.data : [];

      // if (doctorName) {
      //   data = data.filter(
      //     (a) =>
      //       a.doctorName?.trim().toLowerCase() ===
      //       doctorName.trim().toLowerCase()
      //   );
      // }
      setAppointments(data);
    } catch (error) {
      console.log("❌ Error fetching:", error);
      Alert.alert("Error", "Failed to load appointments.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [doctorName, refreshing]);

  // ✅ Load doctor, then fetch appointments
  useEffect(() => {
    (async () => {
      await loadDoctor();
    })();
  }, []);

  useEffect(() => {
    if (doctorName) fetchAppointments();
  }, [doctorName, fetchAppointments]);

  // ✅ Pull to refresh
  const onRefresh = () => {
    setRefreshing(true);
    fetchAppointments();
  };

  // ✅ Update appointment status
  const updateStatus = async (id, action) => {
    const newStatus = action === "accept" ? "confirmed" : "cancelled";
    Alert.alert(
      `${newStatus === "confirmed" ? "Accept" : "Reject"} Appointment`,
      `Are you sure you want to ${newStatus === "confirmed" ? "accept" : "reject"} this appointment?`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: newStatus === "confirmed" ? "Accept" : "Reject",
          onPress: async () => {
            try {
              setLoading(true);
              const res = await axios.put(
                `${API_BASE}/doctorappointments/status/${id}`,
                { status: newStatus },
                { headers: { "Content-Type": "application/json" } }
              );
              Alert.alert("Success", res.data.message || "Status updated!");
              fetchAppointments();
            } catch (err) {
              console.log("❌ Error updating:", err);
              Alert.alert("Error", "Failed to update appointment.");
            } finally {
              setLoading(false);
            }
          },
        },
      ]
    );
  };

  // ✅ Render card
  const renderItem = ({ item }) => {
    const date = item.appointmentDate
      ? new Date(item.appointmentDate).toLocaleDateString()
      : item.appointmentDate;
    const time = item.appointmentTime?.slice(0, 5);

    return (
      <View style={styles.card}>
        <View style={styles.cardLeft}>
          <Text style={styles.patient}>👤 {item.patientName}</Text>
          <Text style={styles.meta}>
            📅 {date}   ⏰ {time}
          </Text>
          <Text style={styles.meta}>👨‍⚕️ {item.doctorName}</Text>

          <Text
            style={[
              styles.status,
              item.status === "pending"
                ? styles.pending
                : item.status === "confirmed"
                ? styles.confirmed
                : styles.cancelled,
            ]}
          >
            {String(item.status).toUpperCase()}
          </Text>
        </View>

        <View style={styles.cardRight}>
          {item.status === "pending" ? (
            <>
              <TouchableOpacity
                style={[styles.btn, styles.accept]}
                onPress={() => updateStatus(item.id, "accept")}
              >
                <Text style={styles.btnText}>✅ Accept</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.btn, styles.reject]}
                onPress={() => updateStatus(item.id, "reject")}
              >
                <Text style={styles.btnText}>❌ Reject</Text>
              </TouchableOpacity>
            </>
          ) : (
            <View style={[styles.btn, styles.disabled]}>
              <Text style={[styles.btnText, { color: "#333" }]}>
                {item.status.toUpperCase()}
              </Text>
            </View>
          )}
        </View>
      </View>
    );
  };

  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <Text style={styles.title}>📅 Doctor Appointments</Text>
        <Text style={styles.subtitle}>
          {doctorName ? `Welcome Dr. ${doctorName}` : ""}
        </Text>
      </View>

      {loading && !refreshing ? (
        <View style={styles.loader}>
          <ActivityIndicator size="large" color="#385dfe" />
          <Text style={{ marginTop: 8, color: "#555" }}>
            Loading appointments...
          </Text>
        </View>
      ) : (
        <FlatList
          data={appointments}
          keyExtractor={(item) => String(item.id)}
          renderItem={renderItem}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
          contentContainerStyle={
            appointments.length === 0 ? styles.emptyContainer : {}
          }
          ListEmptyComponent={
            <View style={styles.emptyBox}>
              <Text style={styles.emptyText}>No appointments found.</Text>
              <Text style={styles.smallText}>Pull down to refresh.</Text>
            </View>
          }
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#eef3ff", padding: 14 },
  header: {
    marginBottom: 12,
    padding: 14,
    backgroundColor: "#385dfe",
    borderRadius: 12,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 6,
  },
  title: { color: "#fff", fontSize: 20, fontWeight: "700" },
  subtitle: { color: "#dbe2ff", fontSize: 13, marginTop: 6 },

  loader: { padding: 24, alignItems: "center" },

  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    elevation: 3,
  },
  cardLeft: { flex: 1, paddingRight: 8 },
  patient: { fontSize: 16, fontWeight: "700", color: "#111827" },
  meta: { color: "#6b7280", marginTop: 6 },
  status: {
    marginTop: 8,
    alignSelf: "flex-start",
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 8,
    fontWeight: "700",
  },
  pending: { backgroundColor: "#fff7e6", color: "#b45309" },
  confirmed: { backgroundColor: "#d1fae5", color: "#065f46" },
  cancelled: { backgroundColor: "#fee2e2", color: "#7f1d1d" },

  cardRight: { width: 120, alignItems: "center" },
  btn: {
    width: "100%",
    paddingVertical: 8,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 6,
  },
  accept: { backgroundColor: "#16a34a" },
  reject: { backgroundColor: "#dc2626" },
  disabled: { backgroundColor: "#e5e7eb" },
  btnText: { color: "#fff", fontWeight: "700" },

  emptyContainer: { flexGrow: 1, justifyContent: "center", alignItems: "center", padding: 40 },
  emptyBox: { alignItems: "center" },
  emptyText: { color: "#374151", fontSize: 16, fontWeight: "600" },
  smallText: { color: "#6b7280", marginTop: 6 },
});
