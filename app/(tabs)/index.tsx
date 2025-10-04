import React from "react";
import { View, FlatList } from "react-native";
import { useRouter } from "expo-router";
import { useFetch } from "../../src/hooks/useFetch";
import ProductCard from "../../src/components/ProductCard";
import Loader from "../../src/components/Loader";
import ErrorMessage from "../../src/components/ErrorMessage";

export default function HomeScreen() {
  const router = useRouter();
  const { data, loading, error } = useFetch("https://fakestoreapi.com/products");

  if (loading) return <Loader />;
  if (error) return <ErrorMessage message={error} />;

  return (
    <View style={{ flex: 1, padding: 10 }}>
      <FlatList
        data={data}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <ProductCard
            product={item}
            onPress={() => router.push(`/request?id=${item.id}`)}
          />
        )}
      />
    </View>
  );
}
