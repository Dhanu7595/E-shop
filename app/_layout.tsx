import React, { useState, useContext, useEffect } from "react";
import { Stack } from "expo-router";
import { CartProvider } from "../src/contexts/CartContext";
import { AuthProvider, AuthContext } from "../app/contexts/AuthContext";
import CustomSplash from "../components/AnimatedSplash";

export default function RootLayout() {
  return (
    <AuthProvider>
      <CartProvider>
        <AppStack />
      </CartProvider>
    </AuthProvider>
  );
}

function AppStack() {
  const { user } = useContext(AuthContext);
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShowSplash(false), 3000); 
    return () => clearTimeout(timer);
  }, []);

  if (showSplash) return <CustomSplash onFinish={() => setShowSplash(false)} />;

  return (
    <Stack screenOptions={{ headerTitleAlign: "center" }}>
      {!user ? (
        <Stack.Screen name="login" options={{ headerShown: false }} />
      ) : (
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      )}

      <Stack.Screen name="request" options={{ title: "Request Product" }} />
      <Stack.Screen name="delivery" options={{ title: "Delivery Location" }} />
      <Stack.Screen name="summary" options={{ title: "Order Summary" }} />
      <Stack.Screen name="status" options={{ title: "Order Status" }} />
    </Stack>
  );
}
