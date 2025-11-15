// UserMedicines.js
import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import axios from "axios";
import { addToCart } from "./cartHelpers";
import { useNavigation } from "@react-navigation/native";


const API_BASE = "http://192.168.100.8:5000/api"; // change if needed

export default function UserMedicines() {
  const [medicines, setMedicines] = useState([]);
  const [search, setSearch] = useState("");
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
const navigation = useNavigation();

  // Fetch medicines from backend
  const fetchMedicines = async () => {
    try {
      const res = await axios.get(`${API_BASE}/medicines`);
      setMedicines(res.data);
      setFiltered(res.data);
    } catch (err) {
      console.log("Error fetching medicines:", err);
    } finally {
      setLoading(false);
    }
  };

  // search filter
  const handleSearch = (text) => {
    setSearch(text);
    if (text.trim() === "") {
      setFiltered(medicines);
    } else {
      const filteredData = medicines.filter((item) =>
        item.name.toLowerCase().includes(text.toLowerCase())
      );
      setFiltered(filteredData);
    }
  };

  useEffect(() => {
    fetchMedicines();
  }, []);

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <View style={{ flex: 1 }}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.company}>{item.company_name}</Text>
        <Text style={styles.desc}>{item.description}</Text>
        <Text style={styles.power}>💊 {item.power}</Text>
        <Text style={styles.price}>💰 Rs. {item.price}</Text>
      </View>

      <TouchableOpacity style={styles.cartBtn} onPress={async () => {
    await addToCart(item);
    navigation.navigate("UserCart"); // open cart screen
  }}>
        <Text style={styles.cartText}>🛒 Add to Cart</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>🏥 Medicines</Text>

      {/* Search Bar */}
      <TextInput
        style={styles.searchBox}
        placeholder="Search medicines..."
        placeholderTextColor="#666"
        value={search}
        onChangeText={handleSearch}
      />

      {loading ? (
        <ActivityIndicator size="large" color="#2563eb" style={{ marginTop: 20 }} />
      ) : (
        <FlatList
          data={filtered}
          keyExtractor={(item) => String(item.id)}
          renderItem={renderItem}
          ListEmptyComponent={
            <Text style={styles.emptyText}>No medicines found 😔</Text>
          }
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f0f4ff", padding: 14 },
  header: {
    fontSize: 22,
    fontWeight: "800",
    color: "#1e3a8a",
    marginBottom: 10,
  },
  searchBox: {
    backgroundColor: "#fff",
    padding: 10,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#dbeafe",
    marginBottom: 14,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 14,
    marginBottom: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 5,
    elevation: 3,
  },
  name: { fontSize: 18, fontWeight: "700", color: "#111827" },
  company: { color: "#6b7280", marginBottom: 4 },
  desc: { color: "#374151", fontSize: 13 },
  power: { color: "#2563eb", marginTop: 4, fontWeight: "600" },
  price: { color: "#16a34a", marginTop: 4, fontWeight: "700" },
  cartBtn: {
    backgroundColor: "#2563eb",
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderRadius: 10,
  },
  cartText: { color: "#fff", fontWeight: "700" },
  emptyText: {
    textAlign: "center",
    color: "#6b7280",
    marginTop: 50,
    fontSize: 16,
  },
});
