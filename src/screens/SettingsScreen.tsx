import React, { useState, useContext } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
  SafeAreaView,
  Alert,
} from "react-native";
import Icon from "react-native-vector-icons/MaterialIcons";
import FontAwesome from "react-native-vector-icons/FontAwesome";
import Feather from "react-native-vector-icons/Feather";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { AuthContext } from "../context/AuthContext";

export default function SettingsScreen({ navigation }: any) {
  const [pushNotifications, setPushNotifications] = useState(true);
  const [emailNotifications, setEmailNotifications] = useState(false);
  const [isDarkTheme, setIsDarkTheme] = useState(false);
  const [locationServices, setLocationServices] = useState(true);
  const [biometricAuth, setBiometricAuth] = useState(false);

  // Get auth context values
  const { logout, setUser, user } = useContext(AuthContext);

  // Logout function
  const handleLogout = () => {
    Alert.alert("Logout Confirmation", "Are you sure you want to log out?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Logout",
        style: "destructive",
        onPress: async () => {
          await logout();
          Alert.alert("Success", "You have been logged out!");
          navigation.replace("Login"); // Go back to login screen
        },
      },
    ]);
  };

  // Delete Account Function
  const handleDeleteAccount = () => {
    Alert.alert(
      "Delete Account",
      "Are you sure you want to delete your account? This action cannot be undone!",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: async () => {
            try {
              // Remove user data from AsyncStorage
              await AsyncStorage.removeItem("user");

              // Reset auth state
              setUser(null);

              // Redirect to Register screen
              navigation.replace("Register");

              // Show success message
              Alert.alert(
                "Account Deleted",
                "Your account has been permanently deleted."
              );
            } catch (error) {
              console.error("Error deleting account:", error);
              Alert.alert(
                "Error",
                "Something went wrong while deleting your account. Please try again."
              );
            }
          },
        },
      ]
    );
  };

  const handleAbout = () => {
    Alert.alert(
      "About Travel App",
      "Version 1.0.0\nDeveloped with React Native\n\nDiscover amazing destinations around the world!",
      [{ text: "OK" }]
    );
  };

  const SettingItem = ({
    icon,
    title,
    subtitle,
    onPress,
    showArrow = true,
    rightComponent,
  }: {
    icon: React.ReactNode;
    title: string;
    subtitle?: string;
    onPress?: () => void;
    showArrow?: boolean;
    rightComponent?: React.ReactNode;
  }) => (
    <TouchableOpacity
      style={styles.settingItem}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={styles.settingLeft}>
        <View style={styles.iconContainer}>{icon}</View>
        <View style={styles.textContainer}>
          <Text style={styles.settingTitle}>{title}</Text>
          {subtitle && <Text style={styles.settingSubtitle}>{subtitle}</Text>}
        </View>
      </View>
      <View style={styles.settingRight}>
        {rightComponent}
        {showArrow && !rightComponent && (
          <Icon name="chevron-right" size={24} color="#adb5bd" />
        )}
      </View>
    </TouchableOpacity>
  );

  const SectionHeader = ({ title }: { title: string }) => (
    <Text style={styles.sectionHeader}>{title}</Text>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerSubtitle}>
            Customize your travel experience
          </Text>
        </View>

        {/* Profile Section */}
        <View style={styles.profileSection}>
          <View style={styles.profileImage}>
            <Text style={styles.profileInitial}>
              {user?.name?.charAt(0) || "U"}
            </Text>
          </View>
          <View style={styles.profileInfo}>
            <Text style={styles.profileName}>{user?.name || "Guest"}</Text>
            <Text style={styles.profileEmail}>
              {user?.email || "Not logged in"}
            </Text>
          </View>
          <TouchableOpacity style={styles.editProfileButton}>
            <Text style={styles.editProfileText}>Edit</Text>
          </TouchableOpacity>
        </View>

        {/* Notifications Section */}
        <SectionHeader title="Notifications" />
        <View style={styles.section}>
          <SettingItem
            icon={<Icon name="notifications-none" size={22} color="#007bff" />}
            title="Push Notifications"
            subtitle="Get notified about travel deals and updates"
            showArrow={false}
            rightComponent={
              <Switch
                value={pushNotifications}
                onValueChange={setPushNotifications}
                trackColor={{ false: "#e9ecef", true: "#007bff" }}
                thumbColor={pushNotifications ? "#ffffff" : "#ffffff"}
              />
            }
          />
          <SettingItem
            icon={<Icon name="email" size={20} color="#007bff" />}
            title="Email Notifications"
            subtitle="Receive newsletters and promotional emails"
            showArrow={false}
            rightComponent={
              <Switch
                value={emailNotifications}
                onValueChange={setEmailNotifications}
                trackColor={{ false: "#e9ecef", true: "#007bff" }}
                thumbColor={emailNotifications ? "#ffffff" : "#ffffff"}
              />
            }
          />
        </View>

        {/* Preferences Section */}
        <SectionHeader title="Preferences" />
        <View style={styles.section}>
          <SettingItem
            icon={<Feather name="moon" size={20} color="#007bff" />}
            title="Dark Mode"
            subtitle={
              isDarkTheme ? "Dark theme enabled" : "Light theme enabled"
            }
            showArrow={false}
            rightComponent={
              <Switch
                value={isDarkTheme}
                onValueChange={setIsDarkTheme}
                trackColor={{ false: "#e9ecef", true: "#007bff" }}
                thumbColor={isDarkTheme ? "#ffffff" : "#ffffff"}
              />
            }
          />
          <SettingItem
            icon={<Feather name="map-pin" size={20} color="#007bff" />}
            title="Location Services"
            subtitle="Help us find nearby destinations"
            showArrow={false}
            rightComponent={
              <Switch
                value={locationServices}
                onValueChange={setLocationServices}
                trackColor={{ false: "#e9ecef", true: "#007bff" }}
                thumbColor={locationServices ? "#ffffff" : "#ffffff"}
              />
            }
          />
          <SettingItem
            icon={<Icon name="fingerprint" size={20} color="#007bff" />}
            title="Biometric Authentication"
            subtitle="Use fingerprint or face recognition"
            showArrow={false}
            rightComponent={
              <Switch
                value={biometricAuth}
                onValueChange={setBiometricAuth}
                trackColor={{ false: "#e9ecef", true: "#007bff" }}
                thumbColor={biometricAuth ? "#ffffff" : "#ffffff"}
              />
            }
          />
        </View>

        {/* Account Section */}
        <SectionHeader title="Account" />
        <View style={styles.section}>
          <SettingItem
            icon={<Icon name="favorite-border" size={20} color="#007bff" />}
            title="Manage Favorites"
            subtitle="View and organize your favorite destinations"
            onPress={() => console.log("Navigate to favorites")}
          />
          <SettingItem
            icon={<Icon name="bar-chart" size={20} color="#007bff" />}
            title="Travel Statistics"
            subtitle="View your travel history and stats"
            onPress={() => console.log("Navigate to stats")}
          />
          <SettingItem
            icon={<FontAwesome name="credit-card" size={20} color="#007bff" />}
            title="Payment Methods"
            subtitle="Manage your payment options"
            onPress={() => console.log("Navigate to payments")}
          />
        </View>

        {/* Support Section */}
        <SectionHeader title="Support & Legal" />
        <View style={styles.section}>
          <SettingItem
            icon={<Icon name="help-outline" size={20} color="#007bff" />}
            title="Help Center"
            subtitle="Get help and support"
            onPress={() => console.log("Navigate to help")}
          />
          <SettingItem
            icon={<Icon name="privacy-tip" size={20} color="#007bff" />}
            title="Privacy Policy"
            subtitle="Read our privacy policy"
            onPress={() => console.log("Navigate to privacy")}
          />
          <SettingItem
            icon={<Icon name="error-outline" size={20} color="#007bff" />}
            title="Terms of Service"
            subtitle="Read our terms of service"
            onPress={() => console.log("Navigate to terms")}
          />
          <SettingItem
            icon={<Icon name="article" size={20} color="#007bff" />}
            title="About"
            subtitle="App version and information"
            onPress={handleAbout}
          />
        </View>

        {/* Danger Zone */}
        <SectionHeader title="Account Actions" />
        <View style={styles.section}>
          {/* Logout Button */}
          <TouchableOpacity style={styles.dangerItem} onPress={handleLogout}>
            <Icon
              name="logout"
              size={20}
              color="#fd7e14"
              style={styles.dangerIcon}
            />
            <Text style={styles.dangerText}>Logout</Text>
          </TouchableOpacity>

          {/* Delete Account Button */}
          <TouchableOpacity
            style={styles.dangerItem}
            onPress={handleDeleteAccount}
          >
            <Icon
              name="delete"
              size={20}
              color="#dc3545"
              style={styles.dangerIcon}
            />
            <Text style={styles.dangerTextDelete}>Delete Account</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.bottomSpacing} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f8f9fa" },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 24,
    backgroundColor: "#ffffff",
    borderBottomWidth: 1,
    borderBottomColor: "#e9ecef",
  },
  headerSubtitle: { fontSize: 16, color: "#6c757d" },
  profileSection: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#ffffff",
    padding: 20,
    marginBottom: 24,
    borderBottomWidth: 1,
    borderBottomColor: "#e9ecef",
  },
  profileImage: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "#007bff",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 16,
  },
  profileInitial: { fontSize: 24, fontWeight: "bold", color: "#ffffff" },
  profileInfo: { flex: 1 },
  profileName: { fontSize: 20, fontWeight: "bold", color: "#2c3e50" },
  profileEmail: { fontSize: 14, color: "#6c757d" },
  editProfileButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: "#f8f9fa",
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#dee2e6",
  },
  editProfileText: { fontSize: 14, fontWeight: "600", color: "#007bff" },
  sectionHeader: {
    fontSize: 13,
    fontWeight: "600",
    color: "#6c757d",
    textTransform: "uppercase",
    marginHorizontal: 20,
    marginBottom: 8,
    marginTop: 24,
  },
  section: {
    backgroundColor: "#ffffff",
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: "#e9ecef",
  },
  settingItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#f8f9fa",
  },
  settingLeft: { flexDirection: "row", alignItems: "center", flex: 1 },
  iconContainer: {
    width: 36,
    height: 36,
    borderRadius: 8,
    backgroundColor: "#f8f9fa",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  textContainer: { flex: 1 },
  settingTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#2c3e50",
    marginBottom: 2,
  },
  settingSubtitle: { fontSize: 13, color: "#6c757d" },
  settingRight: { alignItems: "center", justifyContent: "center" },
  dangerItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#f8f9fa",
  },
  dangerIcon: { marginRight: 12, width: 36, textAlign: "center" },
  dangerText: { fontSize: 16, fontWeight: "600", color: "#fd7e14" },
  dangerTextDelete: { fontSize: 16, fontWeight: "600", color: "#dc3545" },
  bottomSpacing: { height: 40 },
});
