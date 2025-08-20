import React, { useState, useEffect, useContext } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  SafeAreaView,
  Alert,
  Modal,
  TextInput,
  Dimensions,
} from "react-native";
import Icon from "react-native-vector-icons/MaterialIcons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { AuthContext } from "../context/AuthContext";

const { width } = Dimensions.get("window");

export default function ProfileScreen() {
  const [isEditModalVisible, setIsEditModalVisible] = useState(false);
  const { user, setUser } = useContext(AuthContext);

  const [userInfo, setUserInfo] = useState({
    name: "",
    email: "",
    bio: "Travel enthusiast exploring the Nature",
    location: "Rawalpindi, Pakistan",
    joinDate: "March 2023",
    phone: "+1 (555) 123-4567",
  });

  const [editForm, setEditForm] = useState(userInfo);

  // Fetch logged-in user's data from AsyncStorage
  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const storedUser = await AsyncStorage.getItem("user");
        if (storedUser) {
          const parsedUser = JSON.parse(storedUser);
          setUserInfo((prev) => ({
            ...prev,
            name: parsedUser.name || "Guest",
            email: parsedUser.email || "N/A",
          }));
          setEditForm((prev) => ({
            ...prev,
            name: parsedUser.name || "",
            email: parsedUser.email || "",
          }));
        }
      } catch (error) {
        console.error("Error fetching user data:", error);
      }
    };

    fetchUserData();
  }, [user]);

  const handleEditProfile = () => {
    setEditForm({ ...userInfo });
    setIsEditModalVisible(true);
  };

  const handleSaveProfile = async () => {
    try {
      const updatedUser = { 
        ...userInfo, 
        ...editForm, 
        password: user?.password || ""
      };
      setUserInfo(updatedUser);
      setUser(updatedUser);
      await AsyncStorage.setItem("user", JSON.stringify(updatedUser));
      setIsEditModalVisible(false);
      Alert.alert("Success", "Profile updated successfully!");
    } catch (error) {
      console.error("Error saving profile:", error);
      Alert.alert("Error", "Something went wrong while updating your profile.");
    }
  };

  const StatCard = ({ stat }: { stat: any }) => (
    <View style={styles.statCard}>
      <Text style={styles.statValue}>{stat.value}</Text>
      <Text style={styles.statLabel}>{stat.label}</Text>
    </View>
  );

  const TripCard = ({ trip }: { trip: any }) => (
    <View style={styles.tripCard}>
      <Image source={{ uri: trip.image }} style={styles.tripImage} />
      <View style={styles.tripContent}>
        <Text style={styles.tripDestination}>{trip.destination}</Text>
        <Text style={styles.tripDate}>{trip.date}</Text>
      </View>
    </View>
  );

  const travelStats = [
    { label: "Destinations", value: "12" },
    { label: "Countries", value: "8" },
    { label: "Miles", value: "24.5K" },
    { label: "Days", value: "89" },
  ];

  const recentTrips = [
    
    {
      destination: "Tokyo",
      date: "Oct 2024",
      image:
        "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=400",
    },
    {
      destination: "New York",
      date: "Aug 2024",
      image:
        "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=400",
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Profile Header */}
        <View style={styles.header}>
          <View style={styles.profileImageContainer}>
            <Image
              source={{
                uri: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
              }}
              style={styles.profileImage}
            />
          </View>

          <View style={styles.profileInfo}>
            <Text style={styles.name}>{userInfo.name}</Text>
            <Text style={styles.email}>{userInfo.email}</Text>
            <Text style={styles.location}>
              <Icon name="location-on" size={14} color="#495057" />{" "}
              {userInfo.location}
            </Text>
            <Text style={styles.joinDate}>
              Member since {userInfo.joinDate}
            </Text>
          </View>

          <View style={styles.actionButtons}>
            <TouchableOpacity
              style={styles.editButton}
              onPress={handleEditProfile}
            >
              <Text style={styles.editButtonText}>Edit Profile</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.shareButton}>
              <Text style={styles.shareButtonText}>Share</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Bio Section */}
        <View style={styles.bioSection}>
          <Text style={styles.bio}>{userInfo.bio}</Text>
        </View>

        {/* Travel Statistics */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Travel Statistics</Text>
          <View style={styles.statsGrid}>
            {travelStats.map((stat, index) => (
              <StatCard key={index} stat={stat} />
            ))}
          </View>
        </View>

        {/* Recent Trips */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Recent Trips</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.tripsContainer}
          >
            {recentTrips.map((trip, index) => (
              <TripCard key={index} trip={trip} />
            ))}
          </ScrollView>
        </View>

        {/* Contact Information */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Contact Information</Text>
          <View style={styles.contactCard}>
            <View style={styles.contactItem}>
              <Icon
                name="email"
                size={20}
                color="#007bff"
                style={styles.contactIcon}
              />
              <View>
                <Text style={styles.contactLabel}>Email</Text>
                <Text style={styles.contactValue}>{userInfo.email}</Text>
              </View>
            </View>
            <View style={styles.contactItem}>
              <Icon
                name="phone"
                size={20}
                color="#007bff"
                style={styles.contactIcon}
              />
              <View>
                <Text style={styles.contactLabel}>Phone</Text>
                <Text style={styles.contactValue}>{userInfo.phone}</Text>
              </View>
            </View>
          </View>
        </View>

        <View style={styles.bottomSpacing} />
      </ScrollView>

      {/* Edit Profile Modal */}
      <Modal
        visible={isEditModalVisible}
        animationType="slide"
        presentationStyle="pageSheet"
      >
        <SafeAreaView style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <TouchableOpacity onPress={() => setIsEditModalVisible(false)}>
              <Text style={styles.cancelButton}>Cancel</Text>
            </TouchableOpacity>
            <Text style={styles.modalTitle}>Edit Profile</Text>
            <TouchableOpacity onPress={handleSaveProfile}>
              <Text style={styles.saveButton}>Save</Text>
            </TouchableOpacity>
          </View>

          <ScrollView style={styles.modalContent}>
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Name</Text>
              <TextInput
                style={styles.input}
                value={editForm.name}
                onChangeText={(text) =>
                  setEditForm({ ...editForm, name: text })
                }
                placeholder="Enter your name"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Email</Text>
              <TextInput
                style={styles.input}
                value={editForm.email}
                onChangeText={(text) =>
                  setEditForm({ ...editForm, email: text })
                }
                placeholder="Enter your email"
                keyboardType="email-address"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Bio</Text>
              <TextInput
                style={[styles.input, styles.textArea]}
                value={editForm.bio}
                onChangeText={(text) =>
                  setEditForm({ ...editForm, bio: text })
                }
                placeholder="Tell us about yourself"
                multiline
                numberOfLines={3}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Location</Text>
              <TextInput
                style={styles.input}
                value={editForm.location}
                onChangeText={(text) =>
                  setEditForm({ ...editForm, location: text })
                }
                placeholder="Enter your location"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Phone</Text>
              <TextInput
                style={styles.input}
                value={editForm.phone}
                onChangeText={(text) =>
                  setEditForm({ ...editForm, phone: text })
                }
                placeholder="Enter your phone number"
                keyboardType="phone-pad"
              />
            </View>
          </ScrollView>
        </SafeAreaView>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f9fa",
  },
  header: {
    backgroundColor: "#ffffff",
    paddingTop: 20,
    paddingBottom: 24,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#e9ecef",
    alignItems: "center",
  },
  profileImageContainer: {
    marginBottom: 16,
  },
  profileImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 4,
    borderColor: "#007bff",
  },
  profileInfo: {
    alignItems: "center",
    marginBottom: 20,
  },
  name: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#2c3e50",
    marginBottom: 4,
  },
  email: {
    fontSize: 16,
    color: "#6c757d",
    marginBottom: 8,
  },
  location: {
    fontSize: 14,
    color: "#495057",
    marginBottom: 4,
  },
  joinDate: {
    fontSize: 12,
    color: "#898b8dff",
  },
  actionButtons: {
    flexDirection: "row",
    gap: 12,
  },
  editButton: {
    backgroundColor: "#007bff",
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 25,
  },
  editButtonText: {
    color: "#ffffff",
    fontWeight: "600",
    fontSize: 14,
  },
  shareButton: {
    backgroundColor: "#f8f9fa",
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 25,
    borderWidth: 1,
    borderColor: "#dee2e6",
  },
  shareButtonText: {
    color: "#495057",
    fontWeight: "600",
    fontSize: 14,
  },
  bioSection: {
    backgroundColor: "#ffffff",
    padding: 20,
    marginBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#e9ecef",
  },
  bio: {
    fontSize: 16,
    lineHeight: 24,
    color: "#495057",
    textAlign: "center",
  },
  section: {
    backgroundColor: "#ffffff",
    marginBottom: 16,
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#e9ecef",
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#2c3e50",
    marginBottom: 16,
    paddingHorizontal: 20,
  },
  statsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    paddingHorizontal: 20,
    gap: 12,
  },
  statCard: {
    flex: 1,
    minWidth: (width - 60) / 2,
    backgroundColor: "#f8f9fa",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#e9ecef",
  },
  statValue: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#007bff",
    marginBottom: 4,
    marginTop: 8,
  },
  statLabel: {
    fontSize: 12,
    color: "#6c757d",
    textAlign: "center",
  },
  tripsContainer: {
    paddingHorizontal: 20,
  },
  tripCard: {
    width: 140,
    marginRight: 12,
    backgroundColor: "#ffffff",
    borderRadius: 12,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#e9ecef",
  },
  tripImage: {
    width: "100%",
    height: 80,
  },
  tripContent: {
    padding: 12,
  },
  tripDestination: {
    fontSize: 14,
    fontWeight: "600",
    color: "#2c3e50",
    marginBottom: 4,
  },
  tripDate: {
    fontSize: 12,
    color: "#6c757d",
  },
  contactCard: {
    backgroundColor: "#f8f9fa",
    marginHorizontal: 20,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#e9ecef",
  },
  contactItem: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  contactIcon: {
    marginRight: 12,
    width: 30,
  },
  contactLabel: {
    fontSize: 12,
    color: "#6c757d",
    marginBottom: 2,
  },
  contactValue: {
    fontSize: 14,
    color: "#2c3e50",
    fontWeight: "500",
  },
  bottomSpacing: {
    height: 40,
  },
  modalContainer: {
    flex: 1,
    backgroundColor: "#ffffff",
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#e9ecef",
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#2c3e50",
  },
  cancelButton: {
    fontSize: 16,
    color: "#6c757d",
  },
  saveButton: {
    fontSize: 16,
    color: "#007bff",
    fontWeight: "600",
  },
  modalContent: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  inputGroup: {
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: "#495057",
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: "#dee2e6",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
    fontSize: 16,
    backgroundColor: "#ffffff",
  },
  textArea: {
    height: 80,
    textAlignVertical: "top",
  },
});
