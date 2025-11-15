import React, { useEffect, useState } from "react";
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Alert } from "react-native";
import axios from "axios";

export default function ManageAppointments() {
  const [appointments, setAppointments] = useState([]);

  // ✅ Fetch all appointments
  const fetchAppointments = async () => {
    try {
      const res = await axios.get("http://192.168.100.8:5000/api/appointments");
      setAppointments(res.data);
    } catch (error) {
      console.log("❌ Error fetching appointments:", error);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  // ✅ Delete appointment
  const deleteAppointment = (id) => {
    Alert.alert(
      "Confirm Delete",
      "Are you sure you want to delete this appointment?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: async () => {
            try {
              await axios.delete(`http://192.168.100.8:5000/api/appointments/${id}`);
              Alert.alert("Deleted!", "Appointment removed successfully.");
              fetchAppointments();
            } catch (error) {
              console.log("❌ Error deleting appointment:", error);
            }
          },
        },
      ]
    );
  };

  // ✅ Date & Time Formatting
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString();
  };

  const formatTime = (timeString) => {
    return timeString ? timeString.slice(0, 5) : "";
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📅 Manage Appointments</Text>

      <FlatList
        data={appointments}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.cardLeft}>
              <Text style={styles.name}>
                👤 Patient: <Text style={styles.highlight}>{item.patientName}</Text>
              </Text>
              <Text style={styles.detail}>
                👨‍⚕️ Doctor: <Text style={styles.highlight}>{item.doctorName}</Text>
              </Text>
              <Text style={styles.detail}>
                📆 Date: <Text style={styles.highlight}>{formatDate(item.appointmentDate)}</Text>
              </Text>
              <Text style={styles.detail}>
                ⏰ Time: <Text style={styles.highlight}>{formatTime(item.appointmentTime)}</Text>
              </Text>
              <Text style={[styles.status, 
                item.status === "pending"
                  ? styles.pending
                  : item.status === "confirmed"
                  ? styles.confirmed
                  : styles.cancelled
              ]}>
                Status: {item.status.toUpperCase()}
              </Text>
            </View>

            <TouchableOpacity
              style={styles.deleteBtn}
              onPress={() => deleteAppointment(item.id)}
            >
              <Text style={styles.deleteText}>🗑️</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 15, backgroundColor: "#f4f6f9" },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 15, color: "#333" },
  card: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "#fff",
    padding: 15,
    marginBottom: 12,
    borderRadius: 12,
    elevation: 3,
    borderLeftWidth: 5,
    borderLeftColor: "#4a90e2",
  },
  cardLeft: { flex: 1 },
  name: { fontSize: 16, fontWeight: "bold", color: "#222" },
  detail: { fontSize: 14, color: "#555", marginTop: 2 },
  highlight: { fontWeight: "600", color: "#000" },
  status: {
    marginTop: 6,
    fontSize: 13,
    fontWeight: "bold",
    paddingVertical: 3,
    paddingHorizontal: 8,
    borderRadius: 6,
    alignSelf: "flex-start",
  },
  pending: { backgroundColor: "#fff3cd", color: "#856404" },
  confirmed: { backgroundColor: "#d4edda", color: "#155724" },
  cancelled: { backgroundColor: "#f8d7da", color: "#721c24" },
  deleteBtn: {
    backgroundColor: "#ff4d4d",
    padding: 10,
    borderRadius: 50,
    alignSelf: "center",
    marginLeft: 10,
  },
  deleteText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
});
