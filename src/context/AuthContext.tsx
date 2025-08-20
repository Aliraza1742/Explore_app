import React, { createContext, useState, useEffect, ReactNode } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

interface User {
  name: string;
  email: string;
  password: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  register: (newUser: User) => Promise<void>;
  logout: () => Promise<void>; // This now just clears the user state, not storage
  deleteAccount: () => Promise<void>; // New function for actual data removal
  loading: boolean;
  setUser: (user: User | null) => void;
}

export const AuthContext = createContext<AuthContextType>({} as AuthContextType);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadUser = async () => {
      try {
        const storedUser = await AsyncStorage.getItem("user");
        console.log("Stored user data:", storedUser);
        if (storedUser) {
          const parsedUser = JSON.parse(storedUser);
          setUser(parsedUser);
        }
      } catch (error) {
        console.error("Error loading user:", error);
      } finally {
        setLoading(false);
      }
    };
    loadUser();
  }, []);

  const register = async (newUser: User) => {
    try {
      console.log("Registering user:", newUser);
      // Store the user data with a consistent structure
      const userData = {
        name: newUser.name.trim(),
        email: newUser.email.trim().toLowerCase(),
        password: newUser.password
      };
      
      await AsyncStorage.setItem("user", JSON.stringify(userData));
      setUser(userData);
      console.log("User registered successfully:", userData);
    } catch (error) {
      console.error("Error registering user:", error);
      throw error;
    }
  };

  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      console.log("Login attempt with:", { email, password });
      
      // Get the stored user directly from AsyncStorage
      const storedUser = await AsyncStorage.getItem("user");
      console.log("Retrieved from storage:", storedUser);
      
      if (!storedUser) {
        console.log("No user found in storage");
        return false;
      }

      const parsedUser: User = JSON.parse(storedUser);
      console.log("Parsed user:", parsedUser);
      
      // Normalize input email for comparison
      const normalizedInputEmail = email.trim().toLowerCase();
      const normalizedStoredEmail = parsedUser.email.toLowerCase();
      
      console.log("Comparing emails:", normalizedInputEmail, "vs", normalizedStoredEmail);
      console.log("Comparing passwords:", password, "vs", parsedUser.password);
      
      const emailMatch = normalizedInputEmail === normalizedStoredEmail;
      const passwordMatch = password === parsedUser.password;
      
      console.log("Email match:", emailMatch, "Password match:", passwordMatch);
      
      if (emailMatch && passwordMatch) {
        setUser(parsedUser);
        console.log("Login successful");
        return true;
      }
      
      console.log("Login failed - credentials don't match");
      return false;
    } catch (error) {
      console.error("Error during login:", error);
      return false;
    }
  };

  // Updated logout: Only clears the user state, keeps data in storage
  const logout = async () => {
    try {
      setUser(null);
      console.log("User state cleared (data preserved in storage)");
    } catch (error) {
      console.error("Error during logout:", error);
      throw error;
    }
  };

  // New function for actual account deletion (removes data from storage)
  const deleteAccount = async () => {
    try {
      await AsyncStorage.removeItem("user");
      setUser(null);
      console.log("Account deleted successfully - data removed from storage");
    } catch (error) {
      console.error("Error deleting account:", error);
      throw error;
    }
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      login, 
      register, 
      logout, 
      deleteAccount, // Add the new function
      loading, 
      setUser 
    }}>
      {children}
    </AuthContext.Provider>
  );
};