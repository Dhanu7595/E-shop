import React, { createContext, useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

interface AuthContextType {
  user: string | null;
  password: string | null;
  login: (username: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextType>({
  user: null,
  password: null,
  login: async () => {},
  logout: async () => {},
});

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<string | null>(null);
  const [password, setPassword] = useState<string | null>(null);

  useEffect(() => {
  
    AsyncStorage.getItem("user").then((storedUser) => setUser(storedUser));
    AsyncStorage.getItem("password").then((storedPassword) => setPassword(storedPassword));
  }, []);

  const login = async (username: string, password: string) => {
    if (!username || !password) {
      alert("Enter both username and password");
      return;
    }
    await AsyncStorage.setItem("user", username);
    await AsyncStorage.setItem("password", password);
    setUser(username);
    setPassword(password);
  };

  const logout = async () => {
    await AsyncStorage.clear(); 
    setUser(null);
    setPassword(null);
  };

  return (
    <AuthContext.Provider value={{ user, password, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
