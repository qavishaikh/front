// SimpleVideoCall.js
import React, { useEffect } from "react";
import { View, Platform, PermissionsAndroid, Alert } from "react-native";
import WebView from "react-native-webview";

export default function SimpleVideoCall() {
  useEffect(() => {
    async function requestPermissions() {
      if (Platform.OS === "android") {
        try {
          const granted = await PermissionsAndroid.requestMultiple([
            PermissionsAndroid.PERMISSIONS.CAMERA,
            PermissionsAndroid.PERMISSIONS.RECORD_AUDIO,
          ]);

          if (
            granted["android.permission.CAMERA"] !== "granted" ||
            granted["android.permission.RECORD_AUDIO"] !== "granted"
          ) {
            Alert.alert(
              "Permissions Required",
              "Camera and microphone permissions are required for video call"
            );
          }
        } catch (err) {
          console.warn(err);
        }
      }
    }

    requestPermissions();
  }, []);

  const html = `
  <html>
    <body style="margin:0;padding:0;overflow:hidden;">
      <script src="https://download.agora.io/sdk/release/AgoraRTC_N.js"></script>

      <div id="local" style="width: 100%; height: 50%; background:#000;"></div>
      <div id="remote" style="width: 100%; height: 50%; background:#222;"></div>

      <script>
        const APP_ID = "fe375043473d4f14bbf27d821a353e31"; // <-- Replace with your Agora App ID
        const CHANNEL = "testRoom"; // <-- Channel name for testing

        const client = AgoraRTC.createClient({ mode: "rtc", codec: "vp8" });

        async function startCall() {
          await client.join(APP_ID, CHANNEL, null, null);

          const localTrack = await AgoraRTC.createMicrophoneAndCameraTracks();

          const localPlayer = document.getElementById("local");
          localTrack[1].play(localPlayer);

          await client.publish(localTrack);

          client.on("user-published", async (user, mediaType) => {
            await client.subscribe(user, mediaType);

            if (mediaType === "video") {
              const remotePlayer = document.getElementById("remote");
              user.videoTrack.play(remotePlayer);
            }
          });

          client.on("user-unpublished", user => {
            const remotePlayer = document.getElementById("remote");
            remotePlayer.innerHTML = "";
          });
        }

        startCall();
      </script>
    </body>
  </html>
  `;

  return (
    <View style={{ flex: 1 }}>
      <WebView
        originWhitelist={["*"]}
        source={{ html }}
        javaScriptEnabled={true}
        allowsInlineMediaPlayback={true}
        mediaPlaybackRequiresUserAction={false}
        startInLoadingState={true}
      />
    </View>
  );
}
