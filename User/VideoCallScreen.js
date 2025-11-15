import React, { useEffect } from "react";
import { View, StyleSheet, TouchableOpacity, Text } from "react-native";
import { WebView } from "react-native-webview";
import { useNavigation } from "@react-navigation/native";

const VideoCallScreen = () => {
  const navigation = useNavigation();

  // 🔥 Hardcoded IDs for testing
  const userId = 7;
  const doctorId = 8;
  const roomName = `room_${userId}_${doctorId}`;

  useEffect(() => {
    console.log("🎥 Joining room:", roomName);
  }, []);

  const jitsiHTML = `
    <!DOCTYPE html>
    <html>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <script src="https://meet.jit.si/external_api.js"></script>
      </head>
      <body style="margin:0;padding:0;overflow:hidden;">
        <div id="meet" style="height:100vh;width:100vw;"></div>
        <script>
          const domain = "meet.jit.si";
          const options = {
            roomName: "${roomName}",
            parentNode: document.getElementById("meet"),
            configOverwrite: {
              startWithAudioMuted: false,
              startWithVideoMuted: false,
              disableDeepLinking: true,
              prejoinPageEnabled: false,
            },
            interfaceConfigOverwrite: {
              SHOW_JITSI_WATERMARK: false,
              SHOW_BRAND_WATERMARK: false,
              SHOW_WATERMARK_FOR_GUESTS: false,
              TOOLBAR_BUTTONS: [
                'microphone', 'camera', 'chat', 'fullscreen', 'hangup'
              ],
            },
            userInfo: { displayName: "User_7" }
          };
          const api = new JitsiMeetExternalAPI(domain, options);
        </script>
      </body>
    </html>
  `;

  return (
    <View style={styles.container}>
      <WebView
        originWhitelist={["*"]}
        source={{ html: jitsiHTML }}
        javaScriptEnabled={true}
        domStorageEnabled={true}
        allowsInlineMediaPlayback
        mediaPlaybackRequiresUserAction={false}
        allowFileAccess={true}
        allowUniversalAccessFromFileURLs={true}
        mixedContentMode="always"
        onLoadStart={() => console.log("🌐 WebView loading started")}
        onLoadEnd={() => console.log("✅ WebView loaded")}
      />

      <TouchableOpacity
        style={styles.endButton}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.endText}>End Call</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#000" },
  endButton: {
    position: "absolute",
    bottom: 40,
    alignSelf: "center",
    backgroundColor: "#ff3b30",
    paddingVertical: 12,
    paddingHorizontal: 35,
    borderRadius: 30,
    elevation: 5,
  },
  endText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
});

export default VideoCallScreen;
