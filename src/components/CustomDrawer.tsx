import React, { useEffect, useState, useContext } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  Alert,
} from "react-native";
import { DrawerContentScrollView, DrawerItemList } from "@react-navigation/drawer";
import Icon from "react-native-vector-icons/MaterialIcons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { AuthContext } from "../context/AuthContext";
import theme from "../theme/theme";


export default function CustomDrawerContent(props: any) {
  // Use navigation from props for correct typing
  const navigation = props.navigation;

  const { user, setUser } = useContext(AuthContext);
  const [userInfo, setUserInfo] = useState({
    name: "Guest",
    email: "guest@example.com",
  });

  // Fetch user data from AsyncStorage when drawer loads
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const storedUser = await AsyncStorage.getItem("user");
        if (storedUser) {
          const parsedUser = JSON.parse(storedUser);
          setUserInfo({
            name: parsedUser.name || "Guest",
            email: parsedUser.email || "guest@example.com",
          });
          setUser(parsedUser);
        }
      } catch (error) {
        console.error("Error fetching user data in drawer:", error);
      }
    };
    fetchUser();
  }, [user]);


  return (
    <DrawerContentScrollView {...props} contentContainerStyle={styles.container}>
      {/* User Info Section */}
      <View style={styles.profileContainer}>
        <Image
          source={{
            uri: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
          }}
          style={styles.profileImage}
        />
        <Text style={styles.userName}>{userInfo.name}</Text>
        <Text style={styles.userEmail}>{userInfo.email}</Text>
      </View>

      {/* Drawer Items */}
      <DrawerItemList {...props} />

    </DrawerContentScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.surface,
  },
  profileContainer: {
    alignItems: "center",
    paddingVertical: 30,
    marginBottom: 20,
  },
  profileImage: {
    width: 90,
    height: 90,
    borderRadius: 45,
    borderWidth: 3,
    borderColor: "#fff",
    marginBottom: 10,
  },
  userName: {
    fontSize: 20,
    fontWeight: "700",
    color: "#080606ff",
    marginTop: 5,
    
  },
  userEmail: {
    fontSize: 14,
    color: "#0f0f0fff",
    opacity: 0.8,
    marginTop: 2,
  },
  logoutButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#e63946",
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 8,
    marginHorizontal: 16,
    marginTop: 20,

  },
  logoutText: {
    color: "#fff",
    fontWeight: "600",
    marginLeft: 10,
    fontSize: 16,

  },
});
