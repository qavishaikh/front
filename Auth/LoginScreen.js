import React, { useState } from "react";
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  StyleSheet, 
  Alert,
  ActivityIndicator 
} from "react-native";
import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
  if (!email || !password) {
    Alert.alert("Error", "Please enter email and password");
    return;
  }

  setLoading(true);
  try {
    const res = await axios.post("http://192.168.100.8:5000/api/login", { email, password });

    if (res.data.user) {
      const user = res.data.user;
      // Alert.alert("Welcome", `Hello ${user.name}`);
        // await AsyncStorage.setItem("user", JSON.stringify(user));
        // await AsyncStorage.setItem("user", JSON.stringify({ id: user.id, name: user.name }));
        // ✅ Save full user object
  await AsyncStorage.setItem("user", JSON.stringify(user));

  // ✅ Save userId separately
  await AsyncStorage.setItem("userId", user.id.toString());

      // ✅ Role ke hisaab se navigate
      if (user.role === "admin") {
        navigation.replace("AdminScreen");
      } else if (user.role === "doctor") {
        navigation.replace("DoctorScreen");
      } else {
        navigation.replace("UserScreen");
      }
    }
  } catch (err) {
    console.error(err);
    Alert.alert("Error", "Invalid credentials or server error");
  } finally {
    setLoading(false);
  }
};


  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login</Text>

      <TextInput
        placeholder="Email"
        style={styles.input}
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <TextInput
        placeholder="Password"
        style={styles.input}
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <TouchableOpacity style={styles.button} onPress={handleLogin} disabled={loading}>
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.buttonText}>Login</Text>
        )}
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate("Signup")}>
        <Text style={styles.link}>Don’t have an account? Sign Up</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 20, backgroundColor: "#fff" },
  title: { fontSize: 28, fontWeight: "bold", marginBottom: 25, textAlign: "center", color: "#333" },
  input: { borderWidth: 1, borderColor: "#ccc", padding: 12, borderRadius: 8, marginBottom: 15, fontSize: 16 },
  button: { backgroundColor: "#28a745", padding: 15, borderRadius: 8, alignItems: "center", marginTop: 10 },
  buttonText: { color: "#fff", fontSize: 18, fontWeight: "bold" },
  link: { marginTop: 20, textAlign: "center", color: "#007bff", fontSize: 15 }
});
