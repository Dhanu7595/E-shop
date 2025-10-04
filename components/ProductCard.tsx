import React from "react";
import { TouchableOpacity, Text, View } from "react-native";

export default function ProductCard({ product, onPress }: any) {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={{
        padding: 15,
        marginBottom: 10,
        borderWidth: 1,
        borderRadius: 8,
      }}
    >
      <Text style={{ fontWeight: "bold" }}>{product.title}</Text>
      <Text numberOfLines={2}>{product.description}</Text>
      <Text style={{ marginTop: 5 }}>₹{product.price}</Text>
    </TouchableOpacity>
  );
}
