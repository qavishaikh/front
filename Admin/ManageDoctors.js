import React, { useEffect, useState } from "react";
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Alert } from "react-native";
import axios from "axios";

export default function ManageDoctors() {
  const [doctors, setDoctors] = useState([]);

  // Load doctors
  const fetchDoctors = async () => {
    try {
      const res = await axios.get("http://192.168.100.8:5000/api/doctorshow");
      setDoctors(res.data);
    } catch (error) {
      console.log("Error fetching doctors:", error);
    }
  };

  useEffect(() => {
    fetchDoctors();
  }, []);

  // Delete doctor
  const deleteDoctor = async (id) => {
    Alert.alert(
      "Confirm Delete",
      "Are you sure you want to delete this doctor?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: async () => {
            try {
              await axios.delete(`http://192.168.100.8:5000/api/doctorshow/${id}`);
              Alert.alert("Deleted!", "Doctor removed successfully.");
              fetchDoctors(); // refresh list
            } catch (error) {
              console.log("Error deleting doctor:", error);
            }
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>👨‍⚕️ Manage Doctors</Text>
      <FlatList
        data={doctors}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.cardLeft}>
              <Text style={styles.name}>{item.fullName}</Text>
              <Text style={styles.degree}>{item.qualification}</Text>
              <Text style={styles.specialization}>Specialization: {item.specialization}</Text>
              <Text style={styles.fee}>Fee: Rs {item.consultationFee}</Text>
              <Text style={styles.shift}>Shift: {item.shift}</Text>
            </View>
            <TouchableOpacity
              style={styles.deleteBtn}
              onPress={() => deleteDoctor(item.id)}
            >
              <Text style={styles.deleteText}>❌</Text>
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
  name: { fontSize: 18, fontWeight: "bold", color: "#222" },
  degree: { fontSize: 14, fontWeight: "600", color: "#555", marginBottom: 4 },
  specialization: { fontSize: 14, color: "#666" },
  fee: { fontSize: 14, color: "#444", marginTop: 2 },
  shift: { fontSize: 13, color: "#888", marginTop: 2 },
  deleteBtn: {
    backgroundColor: "#ff4d4d",
    padding: 10,
    borderRadius: 50,
    alignSelf: "center",
    marginLeft: 10,
  },
  deleteText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
});
