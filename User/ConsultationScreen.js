import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, FlatList, TouchableOpacity, ActivityIndicator } from "react-native";
import { useNavigation } from "@react-navigation/native";
import AsyncStorage from "@react-native-async-storage/async-storage";

const ConsultationScreen = () => {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigation = useNavigation();
  const [userId, setUserId] = useState(null);

   useEffect(() => {
    const loadUserId = async () => {
      try {
        const storedId = await AsyncStorage.getItem("userId");
        if (storedId) {
          setUserId(parseInt(storedId, 10));
        } else {
          console.log("⚠️ No userId found in AsyncStorage!");
        }
      } catch (error) {
        console.error("Error loading userId:", error);
      }
    };

    loadUserId();
  }, []);

  useEffect(() => {
    if (userId) {
      fetchDoctors();
    }
  }, [userId]);


  useEffect(() => {
    fetchDoctors();
  }, []);

  const fetchDoctors = async () => {
    try {
      const response = await fetch("http://192.168.100.8:5000/api/doctor-consultation"); 
      const data = await response.json();
      setDoctors(data);
    } catch (error) {
      console.error("Error fetching doctors:", error);
    } finally {
      setLoading(false);
    }
  };

  // ✅ Chat button handler
  const handleChat = (doctor) => {
    // console.log("Start chat with:", doctor);

     navigation.navigate("ChatScreen", { doctor });
  };


  const renderDoctor = ({ item }) => (
    <View style={styles.card}>
      <Text style={styles.name}>{item.fullName}</Text>
      <Text style={styles.detail}>Clinic: {item.clinic}</Text>
      <Text style={styles.detail}>Specialization: {item.specialization}</Text>
      <Text style={styles.detail}>City: {item.city}</Text>
      <Text style={styles.detail}>Consultation Fee: Rs {item.consultationFee}</Text>
      <Text style={styles.detail}>Shift: {item.shift}</Text>

      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.chatButton} onPress={() => handleChat(item)}>
          <Text style={styles.buttonText}>Chat</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.videoButton} onPress={() => navigation.navigate("SimpleVideoCall")}>
          <Text style={styles.buttonText} >Video Call</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  if (loading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color="#0066cc" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Available Doctors</Text>
      <FlatList
        data={doctors}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderDoctor}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
    backgroundColor: "#f8f8f8",
  },
  heading: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 15,
    color: "#333",
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 15,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 5,
    elevation: 3,
  },
  name: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 5,
  },
  detail: {
    fontSize: 14,
    color: "#555",
  },
  buttonContainer: {
    flexDirection: "row",
    marginTop: 10,
    justifyContent: "space-between",
  },
  chatButton: {
    backgroundColor: "#007bff",
    padding: 10,
    borderRadius: 8,
    flex: 1,
    marginRight: 5,
    alignItems: "center",
  },
  videoButton: {
    backgroundColor: "#28a745",
    padding: 10,
    borderRadius: 8,
    flex: 1,
    marginLeft: 5,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },
  loader: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});

export default ConsultationScreen;
