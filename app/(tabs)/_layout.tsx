import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import React, { useContext } from "react";
import { Button,View } from "react-native";
import { AuthContext } from "../contexts/AuthContext";
import { useRouter } from "expo-router";

export default function TabsLayout() {
  const { logout } = useContext(AuthContext);
  const router = useRouter();

  const handleLogout = async () => {
    await logout();
    router.replace("/login");
  };

  return (
    <Tabs
      screenOptions={{
        headerShown: true,
        headerTitleAlign: "center",
        tabBarActiveTintColor: "blue",
        tabBarLabelStyle: { fontSize: 12 },
        headerRight: () => <View style={{ marginRight: 20 }}>
        <Button title="Logout" onPress={handleLogout} />
      </View>
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color, size }) => <Ionicons name="home" color={color} size={size} />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarIcon: ({ color, size }) => <Ionicons name="person" color={color} size={size} />,
        }}
      />
    </Tabs>
  );
}
