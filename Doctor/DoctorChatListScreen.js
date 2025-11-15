import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function DoctorChatScreen({ route, navigation }) {
  // route.params may contain:
  // - doctorId (when a user opens chat with a doctor)
  // - userId (when a doctor opens chat with a user)
  // - doctorName / userName
  const params = route?.params || {};
  const [loadingIds, setLoadingIds] = useState(true);

  const [loggedRole, setLoggedRole] = useState(null); // "user" or "doctor"
  const [doctorId, setDoctorId] = useState(null);
  const [doctorName, setDoctorName] = useState(params.doctorName || null);

  const [userId, setUserId] = useState(null);
  const [userName, setUserName] = useState(params.userName || null);

  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const [loadingMessages, setLoadingMessages] = useState(false);

  // -----------------------
  // Helper: convert to number safely
  const toNum = (v) => {
    if (v === null || v === undefined) return null;
    const n = Number(v);
    return Number.isNaN(n) ? null : n;
  };

  // -----------------------
  // Load IDs from AsyncStorage AND use route params smartly
  useEffect(() => {
    const loadIds = async () => {
      try {
        console.log("🔍 Loading stored user & doctor from AsyncStorage...");

        const storedUser = await AsyncStorage.getItem("user");
        const storedDoctor = await AsyncStorage.getItem("doctor");

        const parsedUser = storedUser ? JSON.parse(storedUser) : null;
        const parsedDoctor = storedDoctor ? JSON.parse(storedDoctor) : null;

        console.log("🗄️ AsyncStorage user:", parsedUser);
        console.log("🗄️ AsyncStorage doctor:", parsedDoctor);
        console.log("🧭 route.params:", params);

        // Priority logic:
        // 1) If AsyncStorage has 'doctor' -> loggedRole = doctor
        // 2) Else if AsyncStorage has 'user' -> loggedRole = user
        // 3) Else fallback to route (if route gave a 'role' or ids)
        if (parsedDoctor) {
          // logged in as doctor
          setLoggedRole("doctor");
          setDoctorId(toNum(parsedDoctor.id));
          setDoctorName(parsedDoctor.name || params.doctorName || null);

          // If route passed userId (doctor clicked a user from list)
          if (params.userId) {
            setUserId(toNum(params.userId));
            setUserName(params.userName || null);
          } else if (parsedUser) {
            // rare: both stored
            setUserId(toNum(parsedUser.id));
            setUserName(parsedUser.name || params.userName || null);
          }
        } else if (parsedUser) {
          // logged in as normal user
          setLoggedRole("user");
          setUserId(toNum(parsedUser.id));
          setUserName(parsedUser.name || params.userName || null);

          // If route passed doctorId (user clicked a doctor from list)
          if (params.doctorId) {
            setDoctorId(toNum(params.doctorId));
            setDoctorName(params.doctorName || null);
          }
        } else {
          // No stored login info: fallback to route params
          console.log("⚠️ No stored login found — falling back to route params only.");
          if (params.doctorId && params.userId) {
            // if both provided, decide by param role if available
            setUserId(toNum(params.userId));
            setDoctorId(toNum(params.doctorId));
            setUserName(params.userName || null);
            setDoctorName(params.doctorName || null);
          } else if (params.doctorId) {
            setDoctorId(toNum(params.doctorId));
            setDoctorName(params.doctorName || null);
          } else if (params.userId) {
            setUserId(toNum(params.userId));
            setUserName(params.userName || null);
          }
        }
      } catch (err) {
        console.log("❌ Error reading AsyncStorage:", err);
      } finally {
        setLoadingIds(false);
      }
    };

    loadIds();
  }, [route?.params]);

  // -----------------------
  // Compute whether we are ready to fetch messages
  useEffect(() => {
    if (loadingIds) {
      console.log("⏳ Still loading IDs...");
      return;
    }

    console.log("🧾 IDs after load -> role:", loggedRole, "userId:", userId, "doctorId:", doctorId);

    // Determine final sender/receiver for fetching chat:
    // For message list we always call /:userId/:doctorId where userId is patient id
    const patientId = userId;
    const docId = doctorId;

    if (!patientId || !docId) {
      console.log("⚠️ Missing IDs for fetching messages. patientId:", patientId, "doctorId:", docId);
      return;
    }

    // Fetch messages
    const fetchMessages = async () => {
      try {
        setLoadingMessages(true);
        const url = `http://192.168.100.8:5000/api/consultation-chats/${patientId}/${docId}`;
        console.log("🌍 Fetching messages URL:", url);
        const res = await fetch(url);
        const data = await res.json();
        console.log("💬 Received messages:", data.length, data);
        setMessages(data);
      } catch (err) {
        console.log("❌ Error fetching messages:", err);
      } finally {
        setLoadingMessages(false);
      }
    };

    fetchMessages();
  }, [loadingIds, loggedRole, userId, doctorId]);

  // -----------------------
  // Send message
  const sendMessage = async () => {
    // Determine who is sending and who is receiving:
    // If loggedRole === "user" => sender = userId, receiver = doctorId
    // If loggedRole === "doctor" => sender = doctorId, receiver = userId
    const sender = loggedRole === "doctor" ? doctorId : userId;
    const receiver = loggedRole === "doctor" ? userId : doctorId;

    if (!sender || !receiver) {
      console.log("⚠️ Cannot send message - incomplete IDs. sender:", sender, "receiver:", receiver);
      return;
    }
    if (!text || !text.trim()) {
      console.log("⚠️ Cannot send empty message");
      return;
    }

    const body = {
      senderId: sender,
      receiverId: receiver,
      message: text.trim(),
    };

    console.log("✉️ Sending message:", body);

    try {
      const res = await fetch("http://192.168.100.8:5000/api/consultation-chats", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      if (!res.ok) {
        console.log("❌ Server returned error sending message", res.status);
      } else {
        // append to UI. Ensure we keep same shape as API returns (may add timestamp/id later)
        setMessages((prev) => [...prev, { ...body, timestamp: new Date().toISOString() }]);
        setText("");
      }
    } catch (err) {
      console.log("❌ Error sending message:", err);
    }
  };

  // -----------------------
  // UI
  if (loadingIds) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" />
        <Text style={{ marginTop: 8 }}>Loading...</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, padding: 16, backgroundColor: "#fff" }}>
      <Text style={{ fontSize: 20, fontWeight: "700", marginBottom: 12 }}>
        Chat {doctorName ? `with Dr. ${doctorName}` : userName ? `with ${userName}` : ""}
      </Text>

      {loadingMessages ? (
        <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
          <ActivityIndicator />
          <Text style={{ marginTop: 8 }}>Loading messages...</Text>
        </View>
      ) : messages.length === 0 ? (
        <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
          <Text style={{ color: "#666" }}>No messages yet</Text>
        </View>
      ) : (
        <FlatList
          data={messages}
          keyExtractor={(item, i) => item.id?.toString() ?? i.toString()}
          renderItem={({ item }) => {
            // Determine which id refers to logged in user to style
            const isSentByMe = (loggedRole === "doctor" ? doctorId : userId) === item.senderId;
            return (
              <View
                style={{
                  alignSelf: isSentByMe ? "flex-end" : "flex-start",
                  maxWidth: "75%",
                  backgroundColor: isSentByMe ? "#007bff" : "#e9ecef",
                  padding: 10,
                  borderRadius: 8,
                  marginVertical: 6,
                }}
              >
                <Text style={{ color: isSentByMe ? "#fff" : "#000" }}>{item.message}</Text>
                <Text style={{ fontSize: 10, color: isSentByMe ? "#dbeafe" : "#555", marginTop: 6 }}>
                  {item.timestamp ? new Date(item.timestamp).toLocaleString() : ""}
                </Text>
              </View>
            );
          }}
        />
      )}

      {/* input */}
      <View style={{ flexDirection: "row", marginTop: 12, gap: 8 }}>
        <TextInput
          value={text}
          onChangeText={setText}
          placeholder="Type a message..."
          style={{
            flex: 1,
            borderWidth: 1,
            borderColor: "#ddd",
            padding: 12,
            borderRadius: 8,
          }}
        />
        <TouchableOpacity
          onPress={sendMessage}
          style={{
            backgroundColor: "#007bff",
            paddingVertical: 12,
            paddingHorizontal: 16,
            borderRadius: 8,
            justifyContent: "center",
          }}
        >
          <Text style={{ color: "#fff", fontWeight: "700" }}>Send</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
