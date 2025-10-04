import React from "react";
import { View, Text, Button } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useFetch } from "../src/hooks/useFetch";
import Loader from "../src/components/Loader";
import ErrorMessage from "../src/components/ErrorMessage";
import { useCart } from "../src/contexts/CartContext";

export default function RequestScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { addToCart } = useCart();

  const { data, loading, error } = useFetch(
    id ? `https://fakestoreapi.com/products/${id}` : null
  );

  if (!id) return <Text>Product ID missing!</Text>;
  if (loading) return <Loader />;
  if (error) return <ErrorMessage message={error} />;
  if (!data) return <Text>Product not found!</Text>;

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 18, fontWeight: "bold" }}>{data.title}</Text>
      <Text>{data.description}</Text>
      <Text>₹{data.price}</Text>
      <Button
        title="Add to Cart"
        onPress={() => {
          addToCart(data);
          router.push("/delivery");
        }}
      />
    </View>
  );
}
