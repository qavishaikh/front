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

export default function AdminScreen() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const slideAnim = useState(new Animated.Value(-width))[0];
  const navigation = useNavigation();
  const [admin, setAdmin] = useState(null);

  // Sidebar toggle
  const toggleSidebar = () => {
    Animated.timing(slideAnim, {
      toValue: sidebarOpen ? -width : 0,
      duration: 300,
      useNativeDriver: false,
    }).start();
    setSidebarOpen(!sidebarOpen);
  };

  // Logout
  const handleLogout = async () => {
    try {
      await AsyncStorage.removeItem("user");
      alert("Admin Logged out!");
      navigation.navigate("Home");
    } catch (error) {
      console.log("Logout error:", error);
    }
  };

  // Load Admin info
  useEffect(() => {
    const loadAdmin = async () => {
      try {
        const storedUser = await AsyncStorage.getItem("user");
        if (storedUser) {
          setAdmin(JSON.parse(storedUser));
        }
      } catch (error) {
        console.log("Error loading admin:", error);
      }
    };
    loadAdmin();
  }, []);

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={toggleSidebar} style={styles.menuBtn}>
          <Text style={styles.menuText}>☰</Text>
        </TouchableOpacity>
        <Text style={styles.headerText}>Admin Dashboard</Text>
      </View>

      {/* Main Content */}
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Section 1 — Welcome */}
        <View style={styles.section}>
          <Text style={styles.welcomeText}>
            Welcome, {admin?.name || "Admin"} 👋
          </Text>
          <Text style={styles.subText}>
            Manage doctors, users, appointments, and pharmacy from one place.
          </Text>
        </View>

        {/* Section 2 — Stats Overview */}
        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>2</Text>
            <Text style={styles.statLabel}>Doctors</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>23</Text>
            <Text style={styles.statLabel}>Users</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>30</Text>
            <Text style={styles.statLabel}>Appointments</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>5</Text>
            <Text style={styles.statLabel}>Pharmacy Orders</Text>
          </View>
        </View>

        {/* Section 3 — Quick Actions */}
        <View style={styles.actionsSection}>
          <Text style={styles.sectionTitle}>Quick Management</Text>

          <TouchableOpacity
            style={styles.actionBtn}
            onPress={() => navigation.navigate("ManageDoctors")}
          >
            <Text style={styles.actionText}>🩺 Manage Doctors</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionBtn}
            onPress={() => navigation.navigate("ManageUsers")}
          >
            <Text style={styles.actionText} >👤 Manage Users</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionBtn}     onPress={() => navigation.navigate("ManageAppointments")}>
            <Text style={styles.actionText}>📅 All Appointments</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionBtn}
            onPress={() => navigation.navigate("Pharmacy")}
          >
            <Text style={styles.actionText}>💊 Pharmacy</Text>
          </TouchableOpacity>

           <TouchableOpacity
            style={styles.actionBtn}
            onPress={() => navigation.navigate("AdminOrdersScreen")}
          >
            <Text style={styles.actionText}>🛒 Orders</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionBtn}
            onPress={() => navigation.navigate("Pharmacy")}
          >
            <Text style={styles.actionText} onPress={handleLogout}>👨‍⚕️ Logout</Text>
          </TouchableOpacity>
        </View>

        {/* Section 4 — About */}
        <View style={styles.aboutSection}>
          <Text style={styles.sectionTitle}>About Admin Panel</Text>
          <Text style={styles.aboutText}>
            This Admin Panel is designed to provide full control over the Home
            Doctor system. From managing registered doctors and users to
            handling appointments and pharmacy — everything is available at your
            fingertips. Enjoy a smooth and professional management experience.
          </Text>
        </View>
      </ScrollView>

      {/* Sidebar */}
      <Animated.View style={[styles.sidebar, { left: slideAnim }]}>
        <TouchableOpacity onPress={toggleSidebar} style={styles.closeBtn}>
          <Text style={styles.closeText}>✖</Text>
        </TouchableOpacity>

        <View style={styles.sidebarHeader}>
          <Text style={styles.avatar}>👨‍💼</Text>
          <Text style={styles.userName}>
            {admin?.name
              ? admin.name
              : admin?.email
              ? admin.email.split("@")[0]
              : "Admin"}
          </Text>
        </View>

        <View style={styles.menuItems}>
          <TouchableOpacity style={styles.menuItem}>
            <Text style={styles.menuTextItem}>🏠 Dashboard</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.menuItem}
            onPress={() => navigation.navigate("ManageDoctors")}
          >
            <Text style={styles.menuTextItem}>🩺 Manage Doctors</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.menuItem}
            onPress={() => navigation.navigate("ManageUsers")}
          >
            <Text style={styles.menuTextItem}>👥 Manage Users</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.menuItem}>
            <Text style={styles.menuTextItem}>📋 All Appointments</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.menuItem}
            onPress={() => navigation.navigate("Pharmacy")}
          >
            <Text style={styles.menuTextItem}>💊 Pharmacy</Text>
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
  scrollContent: { padding: 20, paddingBottom: 60 },

  // --- Sections ---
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
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginBottom: 25,
  },
  statCard: {
    backgroundColor: "#fff",
    width: "47%",
    marginVertical: 6,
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

  aboutSection: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 15,
    elevation: 3,
    marginBottom: 25,
  },
  aboutText: { fontSize: 15, color: "#555", lineHeight: 22 },

  // --- Sidebar ---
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
  menuItem: { paddingVertical: 12, borderRadius: 8 },
  menuTextItem: { fontSize: 18, color: "black", fontWeight: "600" },
  logoutBtn: {
    marginTop: "auto",
    padding: 15,
    backgroundColor: "#ff4d4d",
    borderRadius: 8,
    marginBottom: 17,
  },
  logoutText: { color: "#fff", fontWeight: "bold", textAlign: "center" },
});
