import React, { useEffect, useRef } from "react";
import { View, Animated, StyleSheet, Dimensions } from "react-native";
import * as SplashScreen from "expo-splash-screen";

const { width, height } = Dimensions.get("window");

export default function CustomSplash({ onFinish }: { onFinish: () => void }) {
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(opacity, { toValue: 1, duration: 1200, useNativeDriver: true }).start(async () => {
      await new Promise((res) => setTimeout(res, 3000));
      await SplashScreen.hideAsync();
      onFinish(); // call the callback to remove splash
    });
  }, []);

  return (
    <View style={styles.container}>
      <Animated.Image
        source={{
          uri: "https://mir-s3-cdn-cf.behance.net/project_modules/hd_webp/c4c62d86439897.5d99d990947e8.jpg",
        }}
        style={[styles.image, { opacity }]}
        resizeMode="cover"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  image: { width:"100%", height:"100%" },
});
