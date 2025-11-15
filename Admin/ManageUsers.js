import React, { useEffect, useState } from "react";
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Alert } from "react-native";
import axios from "axios";

export default function ManageUsers() {
  const [users, setUsers] = useState([]);

  // Load users
  const fetchUsers = async () => {
    try {
      const res = await axios.get("http://192.168.100.8:5000/api/usershow");
      setUsers(res.data);
    } catch (error) {
      console.log("Error fetching users:", error);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // Delete user
  const deleteUser = async (id) => {
    Alert.alert("Confirm Delete", "Are you sure you want to delete this user?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: async () => {
          try {
            await axios.delete(`http://192.168.100.8:5000/api/usershow/${id}`);
            Alert.alert("Deleted!", "User removed successfully.");
            fetchUsers();
          } catch (error) {
            console.log("Error deleting user:", error);
          }
        },
      },
    ]);
  };

  // Update role
  const updateRole = async (id, currentRole) => {
    const newRole = currentRole === "user" ? "doctor" : "user"; // toggle role
    try {
      await axios.put(`http://192.168.100.8:5000/api/usershow/${id}`, { role: newRole });
      Alert.alert("Updated!", `Role changed to ${newRole}`);
      fetchUsers();
    } catch (error) {
      console.log("Error updating role:", error);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>👥 Manage Users</Text>
      <FlatList
        data={users}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.cardLeft}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.email}>{item.email}</Text>
              <Text style={styles.role}>Role: {item.role}</Text>
            </View>
            <View style={styles.actions}>
              <TouchableOpacity
                style={styles.updateBtn}
                onPress={() => updateRole(item.id, item.role)}
              >
                <Text style={styles.updateText}>🔄 Role</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.deleteBtn}
                onPress={() => deleteUser(item.id)}
              >
                <Text style={styles.deleteText}>❌</Text>
              </TouchableOpacity>
            </View>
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
  email: { fontSize: 14, color: "#666" },
  role: { fontSize: 13, color: "#888", marginTop: 2 },
  actions: { flexDirection: "row", alignItems: "center" },
  updateBtn: {
    backgroundColor: "#4CAF50",
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 6,
    marginRight: 8,
  },
  updateText: { color: "#fff", fontWeight: "bold", fontSize: 13 },
  deleteBtn: {
    backgroundColor: "#ff4d4d",
    padding: 8,
    borderRadius: 6,
  },
  deleteText: { color: "#fff", fontWeight: "bold", fontSize: 13 },
});
