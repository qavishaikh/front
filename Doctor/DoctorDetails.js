import React, { useEffect, useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, Image, ScrollView } from "react-native";
import * as ImagePicker from "expo-image-picker";
import { Picker } from "@react-native-picker/picker";
import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function DoctorProfile({ navigation }) {
  const [user, setUser] = useState(null);
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [clinic, setClinic] = useState("");
  const [clinicAddress, setClinicAddress] = useState("");
  const [city, setCity] = useState("");
  const [specialization, setSpecialization] = useState("");
  const [qualification, setQualification] = useState("");
  const [experience, setExperience] = useState("");
  const [consultationFee, setConsultationFee] = useState("");
  const [timings, setTimings] = useState("");
  const [degreeFile, setDegreeFile] = useState(null);
  const [doctorImage, setDoctorImage] = useState(null);
  const [shift, setShift] = useState("");
  const [filled, setFilled] = useState(false);

  // ✅ Load logged-in user from AsyncStorage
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

  // ✅ Check if doctor profile already exists
  useEffect(() => {
    if (!user) return;
    const checkProfile = async () => {
      try {
        const response = await axios.get(
  `http://192.168.100.8:5000/api/check_doctor_profile/${user.id}`
);
if (response.data.filled) {
  // setFilled(true);
   Alert.alert("Info", "You have already filled the form!");
            setTimeout(() => {
              navigation.replace("DoctorScreen");
            }, 2000);
}
      } catch (error) {
        console.log("Error checking doctor profile:", error);
      }
    };
    checkProfile();
  }, [user]);

  // 📸 Pick Doctor Picture
  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 4],
      quality: 1,
    });
    if (!result.canceled) {
      setDoctorImage(result.assets[0].uri);
    }
  };

  // 📄 Pick Degree Image
  const pickDegreeImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });
    if (!result.canceled) {
      setDegreeFile(result.assets[0].uri);
    }
  };

  const handleSubmit = async () => {
    if (
      !fullName || !phone || !clinic || !clinicAddress || !city ||
      !specialization || !qualification || !experience ||
      !consultationFee || !timings || !degreeFile || !doctorImage
    ) {
      Alert.alert("Error", "⚠️ All fields are required!");
      return;
    }
    if (!shift) {
      Alert.alert("Error", "⚠️ Please select a shift!");
      return;
    }

    try {
      await axios.post("http://192.168.100.8:5000/api/doctor_profile", {
        userId: user.id, // ✅ dynamic userId from AsyncStorage
        fullName,
        phone,
        clinic,
        clinicAddress,
        city,
        specialization,
        qualification,
        experience,
        consultationFee,
        shift,
        timings,
        degreeFile,
        doctorImage,
      });

      Alert.alert("Success", "✅ Profile saved successfully!");
      setFilled(true);
      setTimeout(() => {
        navigation.replace("DoctorScreen"); // ✅ redirect after save
      }, 2000);
    } catch (error) {
      console.error(error);
      Alert.alert("Error", "❌ Failed to save profile!");
    }
  };

  if (filled) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Text style={{ fontSize: 18, color: "green", textAlign: "center" }}>
          ✅ You have already submitted your doctor profile.
        </Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.heading}>Doctor Profile</Text>

      {/* Doctor Picture */}
      <TouchableOpacity style={styles.imageUpload} onPress={pickImage}>
        {doctorImage ? (
          <Image source={{ uri: doctorImage }} style={styles.image} />
        ) : (
          <Text style={styles.buttonText}>📸 Upload Doctor Picture *</Text>
        )}
      </TouchableOpacity>

      {/* Input Fields */}
      <TextInput style={styles.input} placeholder="Full Name *" value={fullName} onChangeText={setFullName} />
      <TextInput style={styles.input} placeholder="Phone Number *" value={phone} onChangeText={setPhone} keyboardType="phone-pad" />
      <TextInput style={styles.input} placeholder="Clinic Name *" value={clinic} onChangeText={setClinic} />
      <TextInput style={styles.input} placeholder="Clinic Address *" value={clinicAddress} onChangeText={setClinicAddress} />
      <TextInput style={styles.input} placeholder="City *" value={city} onChangeText={setCity} />
      <TextInput style={styles.input} placeholder="Specialization *" value={specialization} onChangeText={setSpecialization} />
      <TextInput style={styles.input} placeholder="Qualification *" value={qualification} onChangeText={setQualification} />
      <TextInput style={styles.input} placeholder="Experience (years) *" value={experience} onChangeText={setExperience} keyboardType="numeric" />
      <TextInput style={styles.input} placeholder="Consultation Fee *" value={consultationFee} onChangeText={setConsultationFee} keyboardType="numeric" />

      {/* Shift Picker */}
      <Text style={styles.label}>Select Shift *</Text>
      <View style={styles.pickerContainer}>
        <Picker selectedValue={shift} onValueChange={(itemValue) => setShift(itemValue)} style={styles.picker}>
          <Picker.Item label="-- Select Shift --" value="" />
          <Picker.Item label="Morning" value="morning" />
          <Picker.Item label="Afternoon" value="afternoon" />
          <Picker.Item label="Evening" value="evening" />
          <Picker.Item label="Night" value="night" />
        </Picker>
      </View>

      <TextInput style={styles.input} placeholder="Available Timings * (e.g. 10am - 4pm)" value={timings} onChangeText={setTimings} />

      {/* Degree Upload */}
      <TouchableOpacity style={styles.button} onPress={pickDegreeImage}>
        <Text style={styles.buttonText}>
          {degreeFile ? "📸 Degree Image Selected" : "Upload Degree Image *"}
        </Text>
      </TouchableOpacity>

      {/* Submit */}
      <TouchableOpacity style={styles.submitBtn} onPress={handleSubmit}>
        <Text style={styles.submitText}>Save Profile</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  heading: { fontSize: 22, fontWeight: "bold", marginBottom: 15, textAlign: "center" },
  input: {
    borderWidth: 1,
    padding: 10,
    marginBottom: 10,
    borderRadius: 8,
    borderColor: "#ccc",
  },
  button: {
    backgroundColor: "#ddd",
    padding: 12,
    marginBottom: 10,
    borderRadius: 8,
  },
  buttonText: { textAlign: "center", fontSize: 15 },
  submitBtn: { backgroundColor: "blue", padding: 15, borderRadius: 8, marginTop: 10, marginBottom: 90 },
  submitText: { color: "white", textAlign: "center", fontWeight: "bold" },
  imageUpload: {
    backgroundColor: "#f2f2f2",
    padding: 15,
    marginBottom: 15,
    borderRadius: 8,
    alignItems: "center",
  },
  image: { width: 100, height: 100, borderRadius: 50 },
  label: { fontSize: 16, marginBottom: 5, fontWeight: "500" },
  pickerContainer: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    marginBottom: 10,
  },
  picker: { height: 50, width: "100%" },
});
