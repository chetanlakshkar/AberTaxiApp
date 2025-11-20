import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import SplashScreen from '../screens/SplashScreen';
import LoginScreen from '../screens/LoginScreen';
import SignupScreen from '../screens/SignupScreen';
import HomeScreen from '../screens/HomeScreen';
import MapScreen from '../screens/MapScreen';
import RideRequestScreen from '../screens/RideRequestScreen';
import BookingDetailsScreen from '../screens/BookingDetailsScreen';
import TripsScreen from '../screens/TripsScreen';
import ProfileScreen from '../screens/ProfileScreen';
import PaymentsScreen from '../screens/PaymentsScreen';
import VerifyScreen from '../screens/verifyScreen';



const Stack = createStackNavigator();


export default function AppNavigator() {
return (
<Stack.Navigator screenOptions={{ headerShown: false }}>
<Stack.Screen name="Splash" component={SplashScreen} />
<Stack.Screen name="Login" component={LoginScreen} />
<Stack.Screen name="Signup" component={SignupScreen} />
<Stack.Screen name="Home" component={HomeScreen} />
<Stack.Screen name="Map" component={MapScreen} />
<Stack.Screen name="RideRequest" component={RideRequestScreen} />
<Stack.Screen name="BookingDetails" component={BookingDetailsScreen} />
<Stack.Screen name="Trips" component={TripsScreen} />
<Stack.Screen name="Profile" component={ProfileScreen} />
<Stack.Screen name="Payments" component={PaymentsScreen} />
<Stack.Screen name="VerifyScreen" component={VerifyScreen} />

</Stack.Navigator>
);
}