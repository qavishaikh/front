import React, { useEffect, useState } from "react";
import { View, Text, FlatList, TextInput, TouchableOpacity, StyleSheet } from "react-native";

export default function DoctorChatScreen({ route }) {
  const { userId, userName, doctorId } = route.params;
  const [messages, setMessages] = useState([]);
  const [newMsg, setNewMsg] = useState("");

  useEffect(() => {
    fetch(`http://192.168.100.8:5000/api/consultation-chats/${userId}/${doctorId}`)
      .then((res) => res.json())
      .then((data) => setMessages(data))
      .catch((err) => console.error(err));
  }, []);

  const sendMessage = async () => {
    if (!newMsg.trim()) return;

    const msgObj = { senderId: doctorId, receiverId: userId, message: newMsg };
    await fetch("http://192.168.100.8:5000/api/consultation-chats", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(msgObj),
    });

    setMessages([...messages, { senderId: doctorId, receiverId: userId, message: newMsg }]);
    setNewMsg("");
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#fff" }}>
      <Text style={styles.header}>Chat with {userName}</Text>

      <FlatList
        data={messages}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          <View
            style={[
              styles.message,
              item.senderId === doctorId ? styles.doctorMsg : styles.userMsg,
            ]}
          >
            <Text style={{ color: "#fff" }}>{item.message}</Text>
          </View>
        )}
        contentContainerStyle={{ padding: 10 }}
      />

      <View style={styles.inputContainer}>
        <TextInput
          placeholder="Type message..."
          value={newMsg}
          onChangeText={setNewMsg}
          style={styles.input}
        />
        <TouchableOpacity onPress={sendMessage} style={styles.sendBtn}>
          <Text style={{ color: "#fff", fontWeight: "600" }}>Send</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    textAlign: "center",
    fontSize: 20,
    fontWeight: "bold",
    paddingVertical: 10,
    backgroundColor: "#007AFF",
    color: "#fff",
  },
  message: {
    padding: 10,
    borderRadius: 10,
    marginVertical: 5,
    maxWidth: "75%",
  },
  doctorMsg: {
    alignSelf: "flex-end",
    backgroundColor: "#007AFF",
  },
  userMsg: {
    alignSelf: "flex-start",
    backgroundColor: "#34C759",
  },
  inputContainer: {
    flexDirection: "row",
    padding: 10,
    borderTopWidth: 1,
    borderColor: "#ccc",
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 20,
    paddingHorizontal: 15,
    paddingVertical: 8,
    marginRight: 8,
  },
  sendBtn: {
    backgroundColor: "#007AFF",
    borderRadius: 20,
    paddingHorizontal: 15,
    justifyContent: "center",
  },
});
