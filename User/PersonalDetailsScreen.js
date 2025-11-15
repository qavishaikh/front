import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from "react-native";
import { Picker } from "@react-native-picker/picker";
import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function PersonalDetailsScreen({ navigation }) {
  const [form, setForm] = useState({
    name: "",
    age: "",
    gender: "",
    maritalStatus: "",
    address: "",
    bloodGroup: "",
    disabilityOrAllergy: "",
    sugar: "",
    bloodPressure: "",
  });

  const [user, setUser] = useState(null);

  // ✅ Load current logged-in user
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

  // ✅ Check if this user already filled the form
  useEffect(() => {
    if (!user) return;

    const checkForm = async () => {
      try {
        const response = await axios.get(
          `http://192.168.100.8:5000/api/check_personal_details/${user.id}`
        );

        if (response.data.filled) {
          Alert.alert("Info", "You have already filled the form!");
          setTimeout(() => {
            navigation.replace("UserScreen");
          }, 2000);
        }
      } catch (error) {
        console.log("Error checking personal details:", error);
      }
    };
    checkForm();
  }, [user]);

  const handleChange = (key, value) => {
    setForm({ ...form, [key]: value });
  };

  const handleSubmit = async () => {
    // Validation check
    for (let key in form) {
      if (!form[key] || form[key].trim() === "") {
        const fieldName = key.charAt(0).toUpperCase() + key.slice(1);
        Alert.alert("Error", `Please fill the ${fieldName} field.`);
        return;
      }
    }

    try {
      await axios.post(
        `http://192.168.100.8:5000/api/personal_details`,
        {
          ...form,
          userId: user.id, // send user id to backend
        }
      );

      Alert.alert("Success", "Details saved successfully!");
      setTimeout(() => {
        navigation.replace("UserScreen");
      }, 2000);
    } catch (error) {
      console.error(error);
      Alert.alert("Error", "Error saving details");
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.heading}>Fill Personal Details</Text>

        <TextInput
          style={styles.input}
          placeholder="Name"
          value={form.name}
          onChangeText={(text) => handleChange("name", text)}
        />
        <TextInput
          style={styles.input}
          placeholder="Age"
          value={form.age}
          onChangeText={(text) => handleChange("age", text)}
          keyboardType="numeric"
        />

        <Text style={styles.label}>Gender</Text>
        <View style={styles.pickerContainer}>
          <Picker
            selectedValue={form.gender}
            onValueChange={(value) => handleChange("gender", value)}
          >
            <Picker.Item label="Select Gender" value="" />
            <Picker.Item label="Male" value="Male" />
            <Picker.Item label="Female" value="Female" />
            <Picker.Item label="Other" value="Other" />
          </Picker>
        </View>

        <Text style={styles.label}>Marital Status</Text>
        <View style={styles.pickerContainer}>
          <Picker
            selectedValue={form.maritalStatus}
            onValueChange={(value) => handleChange("maritalStatus", value)}
          >
            <Picker.Item label="Select Marital Status" value="" />
            <Picker.Item label="Single" value="Single" />
            <Picker.Item label="Married" value="Married" />
          </Picker>
        </View>

        <TextInput
          style={styles.input}
          placeholder="Address"
          value={form.address}
          onChangeText={(text) => handleChange("address", text)}
        />
        <TextInput
          style={styles.input}
          placeholder="Blood Group"
          value={form.bloodGroup}
          onChangeText={(text) => handleChange("bloodGroup", text)}
        />
        <TextInput
          style={styles.input}
          placeholder="Any Disability or Allergy"
          value={form.disabilityOrAllergy}
          onChangeText={(text) => handleChange("disabilityOrAllergy", text)}
        />

        <Text style={styles.label}>Sugar</Text>
        <View style={styles.pickerContainer}>
          <Picker
            selectedValue={form.sugar}
            onValueChange={(value) => handleChange("sugar", value)}
          >
            <Picker.Item label="Select Option" value="" />
            <Picker.Item label="Yes" value="Yes" />
            <Picker.Item label="No" value="No" />
          </Picker>
        </View>

        <Text style={styles.label}>Blood Pressure</Text>
        <View style={styles.pickerContainer}>
          <Picker
            selectedValue={form.bloodPressure}
            onValueChange={(value) => handleChange("bloodPressure", value)}
          >
            <Picker.Item label="Select Option" value="" />
            <Picker.Item label="Yes" value="Yes" />
            <Picker.Item label="No" value="No" />
          </Picker>
        </View>

        <TouchableOpacity style={styles.button} onPress={handleSubmit}>
          <Text style={styles.buttonText}>Save Details</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f9f9f9" },
  scrollContent: { padding: 20, paddingBottom: 40 },
  heading: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
    color: "#333",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 12,
    marginBottom: 15,
    borderRadius: 8,
    backgroundColor: "#fff",
  },
  label: { marginBottom: 5, fontWeight: "600", color: "#444" },
  pickerContainer: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    marginBottom: 15,
    backgroundColor: "#fff",
  },
  button: {
    backgroundColor: "#4a90e2",
    padding: 15,
    borderRadius: 8,
    marginTop: 10,
    marginBottom: 20,
  },
  buttonText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 16,
  },
});
