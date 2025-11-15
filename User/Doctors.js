import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  Image,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  TouchableOpacity,
} from "react-native";
import axios from "axios";

const DEFAULT_IMG =
  "https://media.istockphoto.com/id/2077095666/vector/default-placeholder-doctor-portrait-photo-avatar-on-gray-background-greyscale-healthcare.jpg?s=612x612&w=0&k=20&c=en2o7NAtzp_udRQhckeWozkwHiXGz5KCRhTzY3Vbhdo="; // fallback image

export default function DoctorsList({navigation}) {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    axios
      .get("http://192.168.100.8:5000/api/doctors") // ✅ backend URL
      .then((res) => setDoctors(res.data))
      .catch((err) => setError("⚠️ Failed to load doctors. Check backend server."))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#007BFF" />
        <Text style={{ marginTop: 10 }}>Loading doctors...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={{ color: "red" }}>{error}</Text>
      </View>
    );
  }

  const renderDoctor = ({ item }) => (
    <View style={styles.card}>
      <Image
        source={{ uri: item.doctorImage || DEFAULT_IMG }}
        style={styles.image}
        resizeMode="cover"
      />
      <View style={styles.info}>
        <Text style={styles.name}>Doctor Name: {item.fullName}</Text>
        <Text style={styles.specialization}>Specialization:{item.specialization}</Text>
        <Text style={styles.specialization}>💳 Consultation Fee:{item.consultationFee}</Text>
        <Text style={styles.detail}>🎓 Qualification:  {item.qualification || "-"}</Text>
        <Text style={styles.detail}>🧭 Shift: {item.shift || "-"}</Text>
        <Text style={styles.detail}>🕒 Timings: {item.timings || "-"}</Text>
        <Text style={styles.detail}>🏙️ City: {item.city || "-"}</Text>

        {/* Book Button */}
      <TouchableOpacity
  style={styles.bookButton}
  onPress={() => navigation.navigate("BookAppointment", { doctor: item })}
>
  <Text style={{ color: "#fff", fontWeight: "bold" }}>Book Appointment</Text>
</TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>👨‍⚕️ Doctors</Text>
      <FlatList
        data={doctors}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderDoctor}
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
    backgroundColor: "#f4f6f9",
  },
  heading: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
    color: "#333",
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    marginBottom: 20,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 6,
    elevation: 5,
  },
  bookButton: {
  backgroundColor: "#28a745",
  padding: 10,
  borderRadius: 8,
  alignItems: "center",
  marginTop: 10,
},

  image: {
    width: "100%",
    height: 180,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
  },
  info: {
    padding: 15,
  },
  name: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 5,
    color: "#222",
  },
  specialization: {
    fontSize: 16,
    fontWeight: "600",
    color: "#007BFF",
    marginBottom: 10,
  },
  detail: {
    fontSize: 14,
    color: "#555",
    marginBottom: 3,
  },
  button: {
    marginTop: 12,
    backgroundColor: "#007BFF",
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
