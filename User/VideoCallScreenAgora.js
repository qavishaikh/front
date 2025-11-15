import React, { useState, useEffect } from "react";
import { View, Text, TouchableOpacity, PermissionsAndroid, Platform } from "react-native";
import RtcEngine, { RtcLocalView, RtcRemoteView } from "react-native-agora";

const APP_ID = "fe375043473d4f14bbf27d821a353e31";
const CHANNEL_NAME = "HomeDoctorRoom";

export default function VideoCallScreen({ navigation }) {
  const [engine, setEngine] = useState(null);
  const [joined, setJoined] = useState(false);
  const [remoteUid, setRemoteUid] = useState(null);

  useEffect(() => {
    const init = async () => {
      if (Platform.OS === "android") {
        await PermissionsAndroid.requestMultiple([
          PermissionsAndroid.PERMISSIONS.CAMERA,
          PermissionsAndroid.PERMISSIONS.RECORD_AUDIO,
        ]);
      }

      const rtcEngine = await RtcEngine.create(APP_ID);
      await rtcEngine.enableVideo();

      rtcEngine.addListener("UserJoined", uid => setRemoteUid(uid));
      rtcEngine.addListener("UserOffline", () => setRemoteUid(null));
      rtcEngine.addListener("JoinChannelSuccess", () => setJoined(true));

      setEngine(rtcEngine);
    };

    init();

    return () => engine?.destroy();
  }, []);

  const startCall = async () => {
    await engine?.joinChannel(null, CHANNEL_NAME, null, 0);
  };

  const endCall = async () => {
    await engine?.leaveChannel();
    navigation.goBack();
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#000" }}>
      {joined ? (
        <>
          <RtcLocalView.SurfaceView style={{ flex: 1 }} />
          {remoteUid && (
            <RtcRemoteView.SurfaceView
              style={{ width: "100%", height: 200 }}
              uid={remoteUid}
              channelId={CHANNEL_NAME}
            />
          )}
          <TouchableOpacity onPress={endCall} style={{ padding: 20, backgroundColor: "red" }}>
            <Text style={{ color: "#fff", textAlign: "center" }}>End Call</Text>
          </TouchableOpacity>
        </>
      ) : (
        <TouchableOpacity onPress={startCall} style={{ padding: 20, backgroundColor: "green" }}>
          <Text style={{ color: "#fff", textAlign: "center" }}>Start Call</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}
