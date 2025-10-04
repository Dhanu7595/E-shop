import React, { useState } from "react";
import { View, TextInput, Button } from "react-native";
import { useRouter } from "expo-router";
import { useCart } from "../src/contexts/CartContext";

export default function DeliveryScreen() {
  const [address, setAddress] = useState("");
  const { setDeliveryAddress } = useCart();
  const router = useRouter();

  return (
    <View style={{ padding: 20 }}>
      <TextInput
        placeholder="Enter delivery address"
        value={address}
        onChangeText={setAddress}
        style={{ borderWidth: 1, padding: 10, marginBottom: 20 }}
      />
      <Button
        title="Confirm Address"
        onPress={() => {
          setDeliveryAddress(address);
          router.push("/summary");
        }}
      />
    </View>
  );
}
