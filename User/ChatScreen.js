import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  Keyboard,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

const ChatScreen = ({ route }) => {
  const [userId, setUserId] = useState(null); // dynamic user id
  const { doctor } = route.params || {}; // doctor info aa rahi ConsultationScreen se
  // const userId = 8; // abhi testing ke liye fixed user id
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");

  // ✅ Fetch all previous chat messages
  const fetchMessages = async () => {
    try {
      const res = await fetch(
        `http://192.168.100.8:5000/api/consultation-chats/${userId}/${doctor.id}`
      );
      const data = await res.json();
      setMessages(data);
    } catch (err) {
      console.error("Error fetching messages:", err);
    }
  };

  // const [userId, setUserId] = useState(null); // dynamic user id

useEffect(() => {
  const getUserId = async () => {
    try {
      const storedUser = await AsyncStorage.getItem("user");
      if (storedUser) {
        const parsedUser = JSON.parse(storedUser);
        setUserId(parsedUser.id); // user ki ID set
      }
    } catch (error) {
      console.error("Error fetching user ID:", error);
    }
  };

  getUserId();
}, []);


  useEffect(() => {
    // console.log("ChatScreen route.params:", route.params);
    fetchMessages();
  }, []);

  // ✅ Send new message
  const sendMessage = async () => {
    if (!newMessage.trim()) return;

    const payload = {
      senderId: userId,
      receiverId: doctor.id,
      message: newMessage,
    };

    try {
      await fetch("http://192.168.100.8:5000/api/consultation-chats", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      setNewMessage("");
      fetchMessages(); // reload messages
    } catch (err) {
      console.error("Error sending message:", err);
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={90}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={styles.container}>
          <Text style={styles.header}>
            Chat with Dr. {doctor?.fullName || "Unknown"}
          </Text>

          <FlatList
            data={messages}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) => (
              <View
                style={[
                  styles.message,
                  item.senderId === userId ? styles.sent : styles.received,
                ]}
              >
                <Text style={styles.messageText}>{item.message}</Text>
              </View>
            )}
            contentContainerStyle={{ paddingBottom: 10 }}
          />

          <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              placeholder="Type message..."
              value={newMessage}
              onChangeText={setNewMessage}
            />
            <TouchableOpacity style={styles.sendButton} onPress={sendMessage}>
              <Text style={{ color: "#fff", fontWeight: "bold" }}>Send</Text>
            </TouchableOpacity>
          </View>
        </View>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f8f8f8", padding: 10 },
  header: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
    color: "#333",
  },
  message: {
    marginVertical: 4,
    padding: 10,
    borderRadius: 8,
    maxWidth: "80%",
  },
  sent: { backgroundColor: "#c9f7c1", alignSelf: "flex-end" },
  received: { backgroundColor: "#e2e2e2", alignSelf: "flex-start" },
  messageText: { fontSize: 14, color: "#000" },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderTopWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    backgroundColor: "#fff",
    marginBottom:15
  },
  input: {
    flex: 1,
    backgroundColor: "#fff",
    borderRadius: 20,
    paddingHorizontal: 15,
    height: 40,
    borderWidth: 1,
    borderColor: "#ccc",
    marginRight: 8,
  },
  sendButton: {
    backgroundColor: "#007bff",
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 20,
  },
});

export default ChatScreen;
