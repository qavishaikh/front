import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import SplashScreen from './screens/SplashScreen';
import PrivacyPolicyScreen from './screens/PrivacyPolicyScreen';
import HomeScreen from './screens/HomeScreen';
import LoginScreen from './Auth/LoginScreen';
import SignupScreen from './Auth/SignupScreen';
import AdminScreen from './Admin/AdminScreen';
import DoctorScreen from './Doctor/DoctorScreen';
import UserScreen from './User/UserScreen';
import PersonalDetailsScreen from "./User/PersonalDetailsScreen";
import DoctorProfile from "./Doctor/DoctorDetails";
import DoctorsList from "./User/Doctors";
import BookAppointment from "./User/BookAppointment";
import ManageDoctors from "./Admin/ManageDoctors";
import ManageUsers from "./Admin/ManageUsers";
import Chatbot from "./User/Chatbot";
import Pharmacy from "./Admin/Pharmacy";
import ManageAppointments from "./Admin/ManageAppointments";
import DoctorAppointment from "./Doctor/DoctorAppointment";
import UserMedicines from "./User/UserMedicines";
// import UserMedicines from "./UserMedicines";
import UserCart from "./User/UserCart";
import UserOrdersShow from "./User/UserOrdersShow";
import AdminOrdersScreen from "./Admin/AdminOrdersScreen";
import ConsultationScreen from './User/ConsultationScreen';
import ChatScreen from "./User/ChatScreen"; // user chat
import VideoCallScreen from "./User/VideoCallScreen"; // user chat
import DoctorChatScreen from "./Doctor/DoctorChatScreen"; // doctor chat
import DoctorChatListScreen from "./Doctor/DoctorChatListScreen"; // doctor chat
import DoctorCallScreen from "./Doctor/DoctorCallScreen"; // doctor chat
// import DoctorConsultationsScreen from "./Doctor/DoctorConsultationsScreen";

import VideoCallScreenAgora from "./User/VideoCallScreenAgora";
import SimpleVideoCall from "./User/SimpleVideoCall";


const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Splash" screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Splash" component={SplashScreen} />
        <Stack.Screen name="PrivacyPolicy" component={PrivacyPolicyScreen} />
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Signup" component={SignupScreen} />
        <Stack.Screen name="AdminScreen" component={AdminScreen} />
       <Stack.Screen name="DoctorScreen" component={DoctorScreen} />
       <Stack.Screen name="UserScreen" component={UserScreen} />
       <Stack.Screen name="PersonalDetails" component={PersonalDetailsScreen} />
       <Stack.Screen name="DoctorProfile" component={DoctorProfile} />
       <Stack.Screen name="DoctorsList" component={DoctorsList} />
       <Stack.Screen name="BookAppointment" component={BookAppointment} />
       <Stack.Screen name="ManageDoctors" component={ManageDoctors} />
       <Stack.Screen name="ManageUsers" component={ManageUsers} />
       <Stack.Screen name="Chatbot" component={Chatbot} />
       <Stack.Screen name="Pharmacy" component={Pharmacy} />
       <Stack.Screen name="ManageAppointments" component={ManageAppointments} />
      <Stack.Screen name="DoctorAppointment" component={DoctorAppointment} />
      <Stack.Screen name="UserMedicines" component={UserMedicines} />
    <Stack.Screen name="UserCart" component={UserCart} />
    <Stack.Screen name="UserOrdersShow" component={UserOrdersShow} />
    <Stack.Screen name="AdminOrdersScreen" component={AdminOrdersScreen} />
    <Stack.Screen name="ConsultationScreen" component={ConsultationScreen} />
     <Stack.Screen name="ChatScreen" component={ChatScreen} />
        <Stack.Screen name="DoctorChatScreen" component={DoctorChatScreen} />
        {/* <Stack.Screen name="DoctorConsultationsScreen" component={DoctorConsultationsScreen} /> */}
        <Stack.Screen name="DoctorChatListScreen" component={DoctorChatListScreen} />
    <Stack.Screen name="VideoCall" component={VideoCallScreen} />
    <Stack.Screen name="DoctorCallScreen" component={DoctorCallScreen} />
<Stack.Screen name="VideoCallScreenAgora" component={VideoCallScreenAgora} />
<Stack.Screen name="SimpleVideoCall" component={SimpleVideoCall} />


      </Stack.Navigator>
    </NavigationContainer>
  );
}
