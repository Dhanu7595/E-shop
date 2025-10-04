import React from "react";
import { View, Text, FlatList, TouchableOpacity, Button } from "react-native";
import { useRouter } from "expo-router";
import { useCart } from "../src/contexts/CartContext";

export default function SummaryScreen() {
  const { cart, deliveryAddress, increaseQty, decreaseQty } = useCart();
  const router = useRouter();

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <FlatList
        data={cart}
        keyExtractor={(item) => `cart-${item.id}`}
        renderItem={({ item }) => (
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
              padding: 10,
              marginBottom: 10,
              backgroundColor: "#f2f2f2",
              borderRadius: 8,
            }}
          >
            <View style={{ flex: 1 }}>
              <Text style={{ fontWeight: "bold" }}>{item.title}</Text>
              <Text>₹{item.price} x {item.quantity}</Text>
            </View>

            <View style={{ flexDirection: "row", alignItems: "center" }}>
              <TouchableOpacity
                onPress={() => decreaseQty(item.id)}
                style={{
                  backgroundColor: "red",
                  paddingHorizontal: 10,
                  paddingVertical: 5,
                  borderRadius: 5,
                  marginRight: 5,
                }}
              >
                <Text style={{ color: "white", fontSize: 18 }}>-</Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => increaseQty(item.id)}
                style={{
                  backgroundColor: "green",
                  paddingHorizontal: 10,
                  paddingVertical: 5,
                  borderRadius: 5,
                }}
              >
                <Text style={{ color: "white", fontSize: 18 }}>+</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
<View style={{marginBottom:30}}>
      <Text style={{ marginTop: 20, fontSize: 16 }}>Delivery: {deliveryAddress}</Text>
      <Text style={{ fontSize: 18, fontWeight: "bold", marginVertical: 10 }}>
        Total: ₹{total.toFixed(2)}
      </Text>

      <Button title="Confirm Order" onPress={() => router.push("/status")} />
    </View></View>
  );
}
