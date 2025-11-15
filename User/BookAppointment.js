import React, { useState, useEffect } from "react";
import { View, Text, TouchableOpacity, StyleSheet, Alert } from "react-native";
import DateTimePicker from "@react-native-community/datetimepicker";
import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";

export default function BookAppointment({ route, navigation }) {
  const { doctor } = route.params; // sirf doctor aa raha hai
  const [date, setDate] = useState(new Date());
  const [time, setTime] = useState(new Date());
  const [showDate, setShowDate] = useState(false);
  const [showTime, setShowTime] = useState(false);
  const [user, setUser] = useState(null);

  // ✅ User load karo AsyncStorage se
  useEffect(() => {
    const loadUser = async () => {
      try {
        const storedUser = await AsyncStorage.getItem("user");
        if (storedUser) {
          setUser(JSON.parse(storedUser));
        }
      } catch (err) {
        console.log("❌ Error loading user:", err);
      }
    };
    loadUser();
  }, []);

  // ✅ Appointment booking function
  const handleBooking = async () => {
    if (!user) {
      Alert.alert("Error", "User not logged in!");
      return;
    }

    try {
      const payload = {
        doctor_id: doctor.id, // doctor object se ID lo
        user_id: user.id,     // login user ka ID
        appointment_date: date.toISOString().split("T")[0],
        appointment_time: time.toTimeString().split(" ")[0],
      };

      console.log("📤 Sending:", payload);

      const res = await axios.post(
        "http://192.168.100.8:5000/api/appointments/book",
        payload
      );

      Alert.alert("Success", res.data.message);
      navigation.goBack();
    } catch (err) {
      console.log("❌ Booking Error:", err.response?.data || err.message);
      Alert.alert("Error", err.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Book Appointment with {doctor.fullName}
      </Text>

      {/* Date Picker */}
      <TouchableOpacity style={styles.input} onPress={() => setShowDate(true)}>
        <Text>📅 {date.toDateString()}</Text>
      </TouchableOpacity>
      {showDate && (
        <DateTimePicker
          value={date}
          mode="date"
          onChange={(e, d) => {
            setShowDate(false);
            if (d) setDate(d);
          }}
        />
      )}

      {/* Time Picker */}
      <TouchableOpacity style={styles.input} onPress={() => setShowTime(true)}>
        <Text>🕒 {time.toLocaleTimeString()}</Text>
      </TouchableOpacity>
      {showTime && (
        <DateTimePicker
          value={time}
          mode="time"
          onChange={(e, t) => {
            setShowTime(false);
            if (t) setTime(t);
          }}
        />
      )}

      {/* Book Button */}
      <TouchableOpacity style={styles.button} onPress={handleBooking}>
        <Text style={{ color: "#fff", fontWeight: "bold" }}>
          Confirm Appointment
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 20, fontWeight: "bold", marginBottom: 20 },
  input: {
    padding: 15,
    backgroundColor: "#f1f1f1",
    borderRadius: 8,
    marginBottom: 15,
  },
  button: {
    backgroundColor: "#007BFF",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
  },
});
