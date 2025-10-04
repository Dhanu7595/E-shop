import React from "react";
import { View, Text } from "react-native";

export default function ErrorMessage({ message }: { message: string }) {
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text style={{ color: "red" }}>Error: {message}</Text>
    </View>
  );
}
