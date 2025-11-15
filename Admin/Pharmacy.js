// PharmacyScreen.js
import React, { useState, useEffect } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, FlatList, Alert } from "react-native";

export default function PharmacyScreen() {
  const [activeTab, setActiveTab] = useState("list");
  const [medicines, setMedicines] = useState([]);
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [description, setDescription] = useState("");
  const [power, setPower] = useState("");
  const [price, setPrice] = useState("");

  const API_URL = "http://192.168.100.8:5000/api/medicines";

  const fetchMedicines = async () => {
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      setMedicines(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Fetch Medicines Error:", err.message);
    }
  };

  useEffect(() => {
    fetchMedicines();
  }, []);

  const uploadMedicine = async () => {
    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, company_name: company, description, power, price }),
      });
      const data = await res.json();
      Alert.alert("✅ Success", data.message || "Medicine added");
      setName(""); setCompany(""); setDescription(""); setPower(""); setPrice("");
      fetchMedicines();
      setActiveTab("list");
    } catch (err) {
      console.error("Upload Medicine Error:", err.message);
    }
  };

  const renderMedicine = ({ item }) => (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>Medicine Name: {item.name}</Text>
      <Text style={styles.cardSub}>💊Power:  {item.power}</Text>
      <Text style={styles.cardText}>🏢Company Name:  {item.company_name}</Text>
      <Text style={styles.cardText}>📝Use for:  {item.description}</Text>
      <Text style={styles.price}>💵Price:  {item.price} PKR</Text>

      <View style={styles.actionRow}>
        <TouchableOpacity style={[styles.actionBtn, { backgroundColor: "#007bff" }]}>
          <Text style={styles.actionText}>✏️ Edit</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.actionBtn, { backgroundColor: "#dc3545" }]}>
          <Text style={styles.actionText}>🗑 Delete</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Navbar */}
      <View style={styles.navbar}>
        <TouchableOpacity
          style={[styles.navItem, activeTab === "list" && styles.activeNav]}
          onPress={() => setActiveTab("list")}
        >
          <Text style={[styles.navText, activeTab === "list" && styles.activeNavText]}>All Medicines</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.navItem, activeTab === "add" && styles.activeNav]}
          onPress={() => setActiveTab("add")}
        >
          <Text style={[styles.navText, activeTab === "add" && styles.activeNavText]}>Add Medicine</Text>
        </TouchableOpacity>
      </View>

      {activeTab === "list" ? (
        medicines.length > 0 ? (
          <FlatList
            data={medicines}
            keyExtractor={(item) => item.id?.toString()}
            renderItem={renderMedicine}
            contentContainerStyle={{ padding: 10 }}
          />
        ) : (
          <Text style={{ marginTop: 20, textAlign: "center", color: "#555" }}>
            No medicines available
          </Text>
        )
      ) : (
        <View style={styles.form}>
          <Text style={styles.formTitle}>➕ Add New Medicine</Text>
          <TextInput style={styles.input} placeholder="Medicine Name" value={name} onChangeText={setName} />
          <TextInput style={styles.input} placeholder="Company" value={company} onChangeText={setCompany} />
          <TextInput style={styles.input} placeholder="Description" value={description} onChangeText={setDescription} multiline />
          <TextInput style={styles.input} placeholder="Power (e.g. 500mg)" value={power} onChangeText={setPower} />
          <TextInput style={styles.input} placeholder="Price" value={price} onChangeText={setPrice} keyboardType="numeric" />

          <TouchableOpacity style={styles.submitButton} onPress={uploadMedicine}>
            <Text style={styles.submitText}>💾 Save Medicine</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f8f9fa" },

  // 🔹 Navbar
  navbar: {
    flexDirection: "row",
    backgroundColor: "#fff",
    elevation: 2,
    paddingVertical: 12,
    justifyContent: "space-around",
  },
  navItem: { padding: 8 },
  navText: { fontSize: 16, color: "#555" },
  activeNav: { borderBottomWidth: 2, borderBottomColor: "#007bff" },
  activeNavText: { color: "#007bff", fontWeight: "bold" },

  // 🔹 Card
  card: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#eee",
    elevation: 3,
  },
  cardTitle: { fontSize: 20, fontWeight: "bold", marginBottom: 6, color: "#222" },
  cardSub: { fontSize: 14, fontWeight: "600", marginBottom: 4, color: "#007bff" },
  cardText: { fontSize: 14, color: "#444", marginBottom: 4 },
  price: { fontSize: 16, fontWeight: "bold", marginTop: 5, color: "#28a745" },

  actionRow: { flexDirection: "row", marginTop: 10, justifyContent: "flex-end" },
  actionBtn: { paddingVertical: 6, paddingHorizontal: 12, borderRadius: 6, marginLeft: 8 },
  actionText: { color: "#fff", fontSize: 14, fontWeight: "bold" },

  // 🔹 Form
  form: { padding: 20 },
  formTitle: { fontSize: 18, fontWeight: "bold", marginBottom: 12, color: "#007bff" },
  input: {
    width: "100%",
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 8,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#ccc",
  },
  submitButton: {
    backgroundColor: "#28a745",
    padding: 14,
    borderRadius: 8,
    alignItems: "center",
  },
  submitText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
});
