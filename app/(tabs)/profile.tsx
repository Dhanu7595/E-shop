import React, { useContext } from "react";
import { View, Text, StyleSheet,Image } from "react-native";
import { AuthContext } from "../contexts/AuthContext";

export default function ProfileScreen() {
  const { user, password } = useContext(AuthContext);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Profile</Text>
            <Image
        source={{ uri:"https://as1.ftcdn.net/jpg/15/85/01/02/1000_F_1585010203_SkWSJuV6N9MN9wPr5vrjbJ2IytmWVLtK.jpg", }}
        style={{
          width: 120,
          height: 120,
          borderRadius: 60,borderColor:"black",borderWidth:1,  alignSelf: "center",
          marginBottom: 20,
        }}
      />
      {user && password ? (
        <>
          <Text style={styles.info}>Username: {user}</Text>
          <Text style={styles.info}>Password: {password}</Text>
        </>
      ) : (
        <Text>No user data found</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", padding: 10 },
  title: { fontSize: 24, marginBottom: 20 },
  info: { fontSize: 18, marginBottom: 10 },
});
