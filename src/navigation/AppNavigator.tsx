import React, { useContext } from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import MainTabs from "./MainTabs";
import DestinationDetails from "../screens/DestinationDetails";
import LoginScreen from "../screens/LoginScreen";
import RegisterScreen from "../screens/RegisterScreen";
import { AuthContext } from "../context/AuthContext";
import theme from "../theme/theme";

// Import your type definitions (assuming they're in the same file or imported)
import { RootStackParamList, } from "../types/navigation"; // Adjust import path

// Create a typed stack navigator
const Stack = createNativeStackNavigator<RootStackParamList>();

function AppNavigator() {
  const { user, loading } = useContext(AuthContext);

  if (loading) return null; // Show splash later if needed

  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: theme.surface },
        headerTintColor: theme.text,
        headerTitleStyle: { fontSize: 18, fontWeight: "600" },
        animation: "slide_from_right",
      }}
    >
      {user ? (
        <>
          <Stack.Screen 
            name="MainTabs" 
            component={MainTabs} 
            options={{ headerShown: false }} 
          />
          <Stack.Screen 
            name="DestinationDetails" 
            component={DestinationDetails} 
          />
        </>
      ) : (
        <>
          <Stack.Screen 
            name="Login" 
            component={LoginScreen} 
            options={{ headerShown: false }} 
          />
          <Stack.Screen 
            name="Register" 
            component={RegisterScreen} 
            options={{ headerShown: false }} 
          />
        </>
      )}
    </Stack.Navigator>
  );
}

export default AppNavigator;