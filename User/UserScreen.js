import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Dimensions,
  Image,
  ScrollView,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { useState, useEffect } from "react";
import ConsultationScreen from './ConsultationScreen';

const { width } = Dimensions.get("window");

export default function UserScreen() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const slideAnim = useState(new Animated.Value(-width))[0];
  const navigation = useNavigation();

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

  const [user, setUser] = useState(null);

  useEffect(() => {
    const loadUser = async () => {
      try {
        const storedUser = await AsyncStorage.getItem("user");
        if (storedUser) {
          setUser(JSON.parse(storedUser));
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
        <Text style={styles.headerText}>User Dashboard</Text>
      </View>

      {/* Main Content */}
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.welcomeText}>Welcome Back 👋</Text>
        <Text style={styles.userText}>
          {user?.name
            ? user.name
            : user?.email
            ? user.email.split("@")[0]
            : "Guest User"}
        </Text>

        <Text style={styles.subText}>Your Health Companion Awaits</Text>

        {/* Cards Section */}
        <View style={styles.cardContainer}>
          <TouchableOpacity
            style={styles.card}
            onPress={() => navigation.navigate("PersonalDetails")}
          >
            <Image
              source={{
                uri: "https://cdn-icons-png.flaticon.com/512/2922/2922510.png",
              }}
              style={styles.cardImage}
            />
            <Text style={styles.cardTitle}>Personal Details</Text>
            <Text style={styles.cardDesc}>Update your medical info</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.card}
            onPress={() => navigation.navigate("DoctorsList")}
          >
            <Image
              source={{
                uri: "https://cdn-icons-png.flaticon.com/512/3774/3774299.png",
              }}
              style={styles.cardImage}
            />
            <Text style={styles.cardTitle}>Book Appointment</Text>
            <Text style={styles.cardDesc}>Find & book a doctor</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.card}
            onPress={() => navigation.navigate("Chatbot")}
          >
            <Image
              source={{
                uri: "https://cdn-icons-png.flaticon.com/512/4712/4712100.png",
              }}
              style={styles.cardImage}
            />
            <Text style={styles.cardTitle}>AI Consultant</Text>
            <Text style={styles.cardDesc}>Chat with our AI doctor</Text>
            
          </TouchableOpacity>

           <TouchableOpacity
            style={styles.card}
            onPress={() => navigation.navigate("UserMedicines")}
           
          >
            <Image
              source={{
                uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTlsp0b5yGqRJ4Yzmun8K-nTIGkEQ_j0d5O5g&s",
              }}
              style={styles.cardImage}
            />
            <Text style={styles.cardTitle}>Pharmacy</Text>
            <Text style={styles.cardDesc}>Medications at Your Homer</Text>
            
          </TouchableOpacity>

            <TouchableOpacity
            style={styles.card}
            onPress={() => navigation.navigate("UserCart")}
           
          >
            <Image
              source={{
                 uri: "https://cdn-icons-png.flaticon.com/512/6632/6632848.png",
                
              }}
              style={styles.cardImage}
            />
            <Text style={styles.cardTitle}>Add to Cart</Text>
            <Text style={styles.cardDesc}>Your Selected Medicaions</Text>
            
          </TouchableOpacity>

            <TouchableOpacity
            style={styles.card}
            onPress={() => navigation.navigate("UserOrdersShow")}
           
          >
            <Image
              source={{
               uri: "https://e7.pngegg.com/pngimages/936/444/png-clipart-computer-icons-icon-design-order-icon-cdr-angle.png",
              }}
              style={styles.cardImage}
            />
            <Text style={styles.cardTitle}>Orders</Text>
            <Text style={styles.cardDesc}>Your Orders and Order History</Text>
            
          </TouchableOpacity>
        </View>

        {/* ===== Second Section: About Home Doctor ===== */}
        <View style={styles.aboutSection}>
          <Text style={styles.aboutHeading}>About Home Doctor 🏥</Text>
          <Text style={styles.aboutText}>
            Home Doctor is your smart healthcare companion that connects patients
            with doctors anytime, anywhere. From AI consultations to online
            medicine purchasing, we bring hospital-level care to your fingertips.
          </Text>

          <View style={styles.featuresContainer}>
            <View style={styles.featureCard}>
              <Image
                source={{
                  uri: "https://cdn-icons-png.flaticon.com/512/4712/4712100.png",
                }}
                style={styles.featureIcon}
              />
              <Text style={styles.featureTitle}>AI Doctor Chatbot</Text>
              <Text style={styles.featureDesc}>
                Get instant medical guidance through our intelligent AI doctor.
              </Text>
            </View>

            <View style={styles.featureCard}>
              <Image
                source={{
                  uri: "https://cdn-icons-png.flaticon.com/512/3774/3774299.png",
                }}
                style={styles.featureIcon}
              />
              <Text style={styles.featureTitle}>Online Appointments</Text>
              <Text style={styles.featureDesc}>
                Book appointments with top doctors easily from your dashboard.
              </Text>
            </View>

            <View style={styles.featureCard}>
              <Image
                source={{
                  uri: "https://e7.pngegg.com/pngimages/684/606/png-clipart-computer-icons-consult-miscellaneous-text-thumbnail.png",
                }}
                style={styles.featureIcon}
              />
              <Text style={styles.featureTitle}>Video Call Consultations</Text>
              <Text style={styles.featureDesc}>
                You can get Consultations at anytime, anywhere to Certified Doctors by Video Call
              </Text>
            </View>
            <View style={styles.featureCard}>
              <Image
                source={{
                  uri: "https://www.pngmart.com/files/7/Delivery-PNG-Image.png",
                }}
                style={styles.featureIcon}
              />
              <Text style={styles.featureTitle}>Medicines Delivery</Text>
              <Text style={styles.featureDesc}>
                Order prescribed medicines online and get them delivered at home.
              </Text>
            </View>
          </View>
          

          <Image
            source={{
              uri: "https://cdn-icons-png.flaticon.com/512/2966/2966327.png",
            }}
            style={styles.aboutImage}
          />

          <Text style={styles.creditText}>
            Developed by <Text style={styles.devName}>Muhammad Qavi & Team</Text>
            {"\n"}Final Year Project (Batch 2K22)
          </Text>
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
            onPress={() => navigation.navigate("PersonalDetails")}
          >
            <Text style={styles.menuTextItem}>📝 Fill Personal Details</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.menuItem}
            onPress={() => navigation.navigate("DoctorsList")}
          >
            <Text style={styles.menuTextItem}>📅 Book appointment</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.menuItem}    onPress={() => navigation.navigate("ConsultationScreen")}>
            <Text style={styles.menuTextItem}>💬 Consultations</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.menuItem}
            onPress={() => navigation.navigate("Chatbot")}
          >
            <Text style={styles.menuTextItem}>🤖 Ai Doctor Consultant</Text>
          </TouchableOpacity>

            <TouchableOpacity
            style={styles.menuItem}
            onPress={() => navigation.navigate("UserMedicines")}
          >
            <Text style={styles.menuTextItem}>💊 Pharmacy</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.menuItem}
            onPress={() => navigation.navigate("UserCart")}
          >
            <Text style={styles.menuTextItem}>🛒 Cart</Text>
          </TouchableOpacity>

           <TouchableOpacity
            style={styles.menuItem}
            onPress={() => navigation.navigate("UserOrdersShow")}
          >
            <Text style={styles.menuTextItem}>📦 Orders</Text>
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
  container: { flex: 1, backgroundColor: "#eef3ff" },
  header: {
    flexDirection: "row",
    alignItems: "center",
    padding: 15,
    backgroundColor: "#4a90e2",
    elevation: 4,
    marginTop: 10,
  },
  menuBtn: { marginRight: 15 },
  menuText: { fontSize: 28, color: "#fff" },
  headerText: { fontSize: 20, fontWeight: "bold", color: "#fff" },

  content: {
    paddingVertical: 30,
    alignItems: "center",
    justifyContent: "center",
  },
  welcomeText: { fontSize: 26, fontWeight: "700", color: "#2b2b52" },
  userText: { fontSize: 20, color: "#4a90e2", marginTop: 5 },
  subText: { fontSize: 16, color: "#777", marginVertical: 10 },

  cardContainer: {
    width: "100%",
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 15,
    marginTop: 20,
  },
  card: {
    width: width * 0.42,
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 15,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 5,
  },
  cardImage: { width: 70, height: 70, marginBottom: 10 },
  cardTitle: { fontSize: 18, fontWeight: "bold", color: "#333" },
  cardDesc: { fontSize: 13, color: "#777", textAlign: "center", marginTop: 5 },

  /* ===== Second Section Styles ===== */
  aboutSection: {
    backgroundColor: "#fff",
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    paddingVertical: 30,
    paddingHorizontal: 20,
    marginTop: 40,
    elevation: 10,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 10,
  },
  aboutHeading: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#2b2b52",
    textAlign: "center",
    marginBottom: 10,
  },
  aboutText: {
    fontSize: 15,
    color: "#555",
    textAlign: "center",
    marginBottom: 25,
    lineHeight: 22,
  },
  featuresContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 15,
  },
  featureCard: {
    width: width * 0.42,
    backgroundColor: "#f5f7ff",
    borderRadius: 15,
    padding: 15,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  featureIcon: { width: 60, height: 60, marginBottom: 10 },
  featureTitle: { fontSize: 17, fontWeight: "bold", color: "#333" },
  featureDesc: {
    fontSize: 13,
    color: "#666",
    textAlign: "center",
    marginTop: 5,
  },
  aboutImage: {
    width: 120,
    height: 120,
    alignSelf: "center",
    marginTop: 25,
  },
  creditText: {
    textAlign: "center",
    marginTop: 15,
    color: "#444",
    fontSize: 14,
  },
  devName: { color: "#4a90e2", fontWeight: "bold" },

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
    paddingHorizontal: 5,
    borderRadius: 8,
  },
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
