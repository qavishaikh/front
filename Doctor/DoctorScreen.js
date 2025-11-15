import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Dimensions,
  ScrollView,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import AsyncStorage from "@react-native-async-storage/async-storage";

const { width } = Dimensions.get("window");

export default function DoctorScreen({ route }) {
  const selectedUser = { id: 8, name: "Test User" };
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const slideAnim = useState(new Animated.Value(-width))[0];
  const navigation = useNavigation();
  const { doctor_id, fullName } = route?.params || {};
  const [user, setUser] = useState(null);

  const toggleSidebar = () => {
    Animated.timing(slideAnim, {
      toValue: sidebarOpen ? -width : 0,
      duration: 300,
      useNativeDriver: false,
    }).start();
    setSidebarOpen(!sidebarOpen);
  };

  const handleLogout = () => {
    alert("Logged out!");
    navigation.navigate("Home");
  };

  useEffect(() => {
    const loadUser = async () => {
      try {
        const storedUser = await AsyncStorage.getItem("user");
        if (storedUser) {
          const parsed = JSON.parse(storedUser);
          setUser(parsed);
        }
      } catch (error) {
        console.log("Error loading user:", error);
      }
    };
    loadUser();
  }, []);

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={toggleSidebar} style={styles.menuBtn}>
          <Text style={styles.menuText}>☰</Text>
        </TouchableOpacity>
        <Text style={styles.headerText}>Doctor Dashboard</Text>
      </View>

      {/* Main Content */}
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Section 1 — Welcome */}
        <View style={styles.section}>
          <Text style={styles.welcomeText}>
            Welcome, {user?.name || "Doctor"} 👋
          </Text>
          <Text style={styles.subText}>
            Manage your appointments, consultations, and patients efficiently.
          </Text>
        </View>

        {/* Section 2 — Stats */}
        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>32</Text>
            <Text style={styles.statLabel}>Appointments</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>14</Text>
            <Text style={styles.statLabel}>Patients</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>4.8★</Text>
            <Text style={styles.statLabel}>Rating</Text>
          </View>
        </View>

        {/* Section 3 — Actions */}
        <View style={styles.actionsSection}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <TouchableOpacity
            style={styles.actionBtn}
            onPress={() => navigation.navigate("DoctorProfile")}
          >
            <Text style={styles.actionText}>🩺 View Profile</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionBtn}
            onPress={() =>
             navigation.navigate("DoctorAppointment", { doctor_id: user?.id })
            }
          >
            <Text style={styles.actionText}>📅 My Appointments</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionBtn}  onPress={() =>
          navigation.navigate("DoctorChatListScreen", { user: selectedUser })
            }>
            <Text style={styles.actionText}>💬 Consultations</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionBtn}>
            <Text style={styles.actionText} onPress={handleLogout}>👨‍⚕️ Logout</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Sidebar */}
      <Animated.View style={[styles.sidebar, { left: slideAnim }]}>
        <TouchableOpacity onPress={toggleSidebar} style={styles.closeBtn}>
          <Text style={styles.closeText}>✖</Text>
        </TouchableOpacity>

        <View style={styles.sidebarHeader}>
          <Text style={styles.avatar}>👤</Text>
          <Text style={styles.userName}>
            {user?.name
              ? user.name
              : user?.email
              ? user.email.split("@")[0]
              : "Guest User"}
          </Text>
        </View>

        <View style={styles.menuItems}>
          <TouchableOpacity style={styles.menuItem}>
            <Text style={styles.menuTextItem}>🏠 Dashboard</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.menuItem}
            onPress={() => navigation.navigate("DoctorProfile")}
          >
            <Text style={styles.menuTextItem}>📝 Doctor Profile</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.menuItem}
            onPress={() =>
              navigation.navigate("DoctorAppointment", { doctor_id: user?.id })
            }
          >
            <Text style={styles.menuTextItem}>📅 My Appointments</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.menuItem}>
            <Text style={styles.menuTextItem}>💬 Consultations</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
          <Text style={styles.logoutText}>🚪 Logout</Text>
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f9fafc" },
  header: {
    flexDirection: "row",
    alignItems: "center",
    padding: 15,
    backgroundColor: "#007bff",
    elevation: 6,
    marginTop: 10,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  menuBtn: { marginRight: 15 },
  menuText: { fontSize: 28, color: "#fff" },
  headerText: { fontSize: 20, fontWeight: "bold", color: "#fff" },
  scrollContent: {
    padding: 20,
  },
  section: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 15,
    elevation: 3,
    marginBottom: 20,
  },
  welcomeText: { fontSize: 22, fontWeight: "bold", color: "#333" },
  subText: { fontSize: 16, marginTop: 5, color: "#666" },
  statsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 25,
  },
  statCard: {
    backgroundColor: "#fff",
    flex: 1,
    marginHorizontal: 5,
    borderRadius: 15,
    alignItems: "center",
    paddingVertical: 20,
    elevation: 3,
  },
  statNumber: { fontSize: 24, fontWeight: "bold", color: "#007bff" },
  statLabel: { fontSize: 14, color: "#666", marginTop: 5 },
  actionsSection: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 15,
    elevation: 3,
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 10,
  },
  actionBtn: {
    backgroundColor: "#007bff",
    padding: 15,
    borderRadius: 10,
    marginVertical: 8,
  },
  actionText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "center",
  },
  sidebar: {
    position: "absolute",
    top: 0,
    bottom: 0,
    width: width * 0.7,
    backgroundColor: "#fff",
    padding: 20,
    elevation: 15,
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowOffset: { width: 2, height: 0 },
    borderTopRightRadius: 20,
    borderBottomRightRadius: 20,
  },
  closeBtn: { alignSelf: "flex-end", padding: 5, marginBottom: 20 },
  closeText: { fontSize: 22, color: "#333" },
  sidebarHeader: {
    alignItems: "center",
    marginBottom: 30,
    borderBottomWidth: 1,
    borderColor: "#ddd",
    paddingBottom: 15,
  },
  avatar: { fontSize: 50, marginBottom: 10 },
  userName: { fontSize: 20, fontWeight: "bold", color: "#333" },
  menuItems: { marginTop: 10 },
  menuItem: {
    paddingVertical: 12,
    borderRadius: 8,
  },
  menuTextItem: { fontSize: 18, color: "#000", fontWeight: "600" },
  logoutBtn: {
    marginTop: "auto",
    padding: 15,
    backgroundColor: "#ff4d4d",
    borderRadius: 8,
    marginBottom: 17,
  },
  logoutText: { color: "#fff", fontWeight: "bold", textAlign: "center" },
});
