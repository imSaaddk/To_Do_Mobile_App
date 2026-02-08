import React, { useEffect } from "react";
import { View, ActivityIndicator, StyleSheet } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

const AuthCheck = ({ navigation }) => {

  useEffect(() => {
    checkToken();
  }, []);

  const checkToken = async () => {
    try {
      const token = await AsyncStorage.getItem("token");

      if (token) {
        // ✅ User already logged in
        navigation.reset({
          index: 0,
          routes: [{ name: "BottomTab" }],
        });
      } else {
        // ❌ No token → login
        navigation.reset({
          index: 0,
          routes: [{ name: "SignIn" }],
        });
      }
    } catch (error) {
      navigation.reset({
        index: 0,
        routes: [{ name: "SignIn" }],
      });
    }
  };

  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color="#1253AA" />
    </View>
  );
};

export default AuthCheck;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
