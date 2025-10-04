import React, { useEffect, useState } from "react";
import { View, Text, Button } from "react-native";
import { useRouter } from "expo-router";

export default function StatusScreen() {
  const [status, setStatus] = useState("Pending");
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => setStatus("En Route"), 2000);
    const timer2 = setTimeout(() => setStatus("Delivered"), 4000);
    return () => {
      clearTimeout(timer);
      clearTimeout(timer2);
    };
  }, []);

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text style={{ fontSize: 20, fontWeight: "bold" }}>Order Status: {status}</Text>
      {status === "Delivered" && (
        <Button title="Back to Home" onPress={() => router.push("/")} />
      )}
    </View>
  );
}
