import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
} from "react-native";
import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function DoctorAppointments({ route }) {
  const { doctor_id: paramDoctorId } = route.params || {};
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [doctorId, setDoctorId] = useState(paramDoctorId || null);

  // 🔹 DoctorId load from AsyncStorage
  useEffect(() => {
    const loadDoctorId = async () => {
      if (!doctorId) {
        const storedUser = await AsyncStorage.getItem("user");
        if (storedUser) {
          const parsed = JSON.parse(storedUser);
          console.log("🟢 AsyncStorage doctor found:", parsed);
          setDoctorId(parsed.id);
        } else {
          console.log("⚠️ No doctor found in AsyncStorage");
        }
      } else {
        console.log("✅ doctorId from route:", doctorId);
      }
    };
    loadDoctorId();
  }, []);

  // 🔹 Fetch Appointments
  const fetchAppointments = async (id) => {
    try {
      console.log("📡 Fetching appointments for doctorId:", id);
      const url = `192.168.100.8:5000/api/appointments/doctor/${id}`;
      console.log("🌐 API URL:", url);

      const res = await fetch(url);
      const data = await res.json();

      console.log("📥 API raw response:", data);

      if (Array.isArray(data)) {
        setAppointments(data);
        console.log("✅ Appointments set in state:", data.length);
      } else {
        console.log("⚠️ Unexpected response format:", data);
        setAppointments([]);
      }
    } catch (err) {
      console.error("❌ Error fetching appointments:", err);
    } finally {
      setLoading(false);
    }
  };

  // 🔹 Fetch when doctorId changes
  useEffect(() => {
    if (doctorId) {
      console.log("🚀 doctorId ready, fetching appointments...");
      fetchAppointments(doctorId);
    }
  }, [doctorId]);

  // 🔹 Update Status
  const updateStatus = async (id, status) => {
    try {
      console.log(`🔄 Updating appointment ${id} to status:`, status);
      await axios.put(
        `http://192.168.100.8:5000/api/appointments/status/${id}`,
        { status }
      );
      console.log("✅ Status updated, refreshing list...");
      fetchAppointments(doctorId);
    } catch (err) {
      console.error("❌ Update Error:", err);
    }
  };

  // 🔹 Render appointment item
  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Text style={styles.patient}>👤 {item.patient_name}</Text>
      <Text>📧 {item.patient_email}</Text>
      <Text>
        📅 {item.appointment_date} ⏰ {item.appointment_time}
      </Text>
      <Text>
        Status:{" "}
        <Text
          style={{
            fontWeight: "bold",
            color:
              item.status === "confirmed"
                ? "green"
                : item.status === "cancelled"
                ? "red"
                : "orange",
          }}
        >
          {item.status}
        </Text>
      </Text>

      {item.status === "pending" && (
        <View style={styles.actions}>
          <TouchableOpacity
            style={[styles.btn, { backgroundColor: "green" }]}
            onPress={() => updateStatus(item.id, "confirmed")}
          >
            <Text style={styles.btnText}>✅ Accept</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.btn, { backgroundColor: "red" }]}
            onPress={() => updateStatus(item.id, "cancelled")}
          >
            <Text style={styles.btnText}>❌ Reject</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#007BFF" />
        <Text>Loading appointments...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>📋 My Appointments</Text>
      <FlatList
        data={appointments}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        ListEmptyComponent={<Text>⚠️ No appointments found</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 15, backgroundColor: "#f8f9fa" },
  heading: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 15,
    textAlign: "center",
  },
  card: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    elevation: 3,
  },
  patient: { fontSize: 16, fontWeight: "bold", marginBottom: 5 },
  actions: {
    flexDirection: "row",
    marginTop: 10,
    justifyContent: "space-between",
  },
  btn: { flex: 1, padding: 10, borderRadius: 5, marginHorizontal: 5 },
  btnText: { color: "#fff", textAlign: "center", fontWeight: "bold" },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
});
