import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { WebView } from "react-native-webview";

export default function DoctorCallScreen() {
  const [callAccepted, setCallAccepted] = useState(false);

  // 🔥 Hardcoded for same test room
  const roomName = "room_7_8";
  const userName = "Patient 7";

  const handleAccept = () => setCallAccepted(true);
  const handleReject = () => console.log("❌ Call Rejected");

  return (
    <View style={styles.container}>
      {!callAccepted ? (
        <View style={styles.center}>
          <Text style={styles.title}>Incoming call from {userName}</Text>
          <View style={styles.buttons}>
            <TouchableOpacity style={styles.accept} onPress={handleAccept}>
              <Text style={styles.buttonText}>Accept</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.reject} onPress={handleReject}>
              <Text style={styles.buttonText}>Reject</Text>
            </TouchableOpacity>
          </View>
        </View>
      ) : (
        <WebView
          originWhitelist={["*"]}
          source={{
            uri: `https://meet.jit.si/${roomName}#config.disableDeepLinking=true&interfaceConfig.WELCOME_PAGE_ENABLED=false`,
          }}
          javaScriptEnabled={true}
          domStorageEnabled={true}
          allowsInlineMediaPlayback
          allowFileAccess={true}
          allowUniversalAccessFromFileURLs={true}
          mixedContentMode="always"
          style={{ flex: 1 }}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  title: { fontSize: 20, marginBottom: 20, fontWeight: "bold" },
  buttons: { flexDirection: "row", gap: 20 },
  accept: {
    backgroundColor: "green",
    padding: 15,
    borderRadius: 10,
    marginRight: 10,
  },
  reject: { backgroundColor: "red", padding: 15, borderRadius: 10 },
  buttonText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
});
