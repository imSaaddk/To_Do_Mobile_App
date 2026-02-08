import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  KeyboardAvoidingView,
  TouchableWithoutFeedback,
  ScrollView,
  Keyboard,
  Alert,
  ActivityIndicator,
  Platform,
} from "react-native";
import LinearGradient from "react-native-linear-gradient";
import axios from 'react-native-axios'

import Checkmark from "../../components/Checkmark";
import RectangleFour from "../../components/RectangleFour";
import RectangleFive from "../../components/RectangleFive";
import RectangleSix from "../../components/RectangleSix";
import SignUp from "../../components/SignUp";
import AlreadyAccountText from "../../components/AlreadyAccountText";
import LoginChoiceTwo from "../../components/LoginChoiceTwo";

const SignupScreen = ({ navigation }) => {
  // form states
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // validation flags (used by your input components)
  const [errorFullName, setErrorFullName] = useState(false);
  const [errorEmail, setErrorEmail] = useState(false);
  const [errorPassword, setErrorPassword] = useState(false);

  // loading flag for submit button / spinner
  const [loading, setLoading] = useState(false);

  // IMPORTANT: adjust this URL to match your backend reachable address
  // Examples:
  // - Android emulator (default): http://10.0.2.2:3000/api/auth/signup
  // - iOS simulator: http://127.0.0.1:3000/api/auth/signup
  // - Physical device on same Wi-Fi: http://192.168.x.y:3000/api/auth/signup (your machine IP)
  const BACKEND_URL = "http://todomobileappbackend-production-777f.up.railway.app/api/auth/signup";

  const validateFields = () => {
    let valid = true;
    if (fullName.trim() === "") {
      setErrorFullName(true);
      valid = false;
    } else setErrorFullName(false);

    if (email.trim() === "") {
      setErrorEmail(true);
      valid = false;
    } else setErrorEmail(false);

    if (password.trim() === "") {
      setErrorPassword(true);
      valid = false;
    } else setErrorPassword(false);

    return valid;
  };

  const handleSignUp = async () => {
    // validate locally first
    if (!validateFields()) return;

    setLoading(true);

    try {
      // payload to send
      const payload = {
        fullName: fullName.trim(),
        email: email.trim(),
        password: password, // backend should hash it
      };

      // axios POST: url, data, optional config
      const response = await axios.post(BACKEND_URL, payload, {
        headers: {
          "Content-Type": "application/json",
        },
        timeout: 10000, // optional: 10s timeout
      });

      // handle success
      // Assuming backend returns something like { success: true, user: {...} }
      Alert.alert("Success!", "Account created successfully.");
      console.log("Signup response:", response.data);

      // reset form
      setFullName("");
      setEmail("");
      setPassword("");
      setErrorFullName(false);
      setErrorEmail(false);
      setErrorPassword(false);

      // optionally navigate to SignIn or Home
      navigation.navigate("SignIn");
      
    } catch (err) {
      console.log("Signup error:", err);

      // network / server errors handling
      if (err.response) {
        // server responded with a status code outside 2xx
        const serverMessage =
          err.response.data?.message || JSON.stringify(err.response.data);
        Alert.alert("Signup failed", serverMessage);
      } else if (err.request) {
        // request made but no response
        Alert.alert(
          "Network error",
          "Could not reach the server. Make sure your backend is running and reachable from this device."
        );
      } else {
        // something else
        Alert.alert("Error", err.message || "An unknown error occurred");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = () => navigation.navigate("SignIn");

  return (
    <LinearGradient colors={["#1253AA", "#05243e"]} style={{ height: "100%" }}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={Platform.OS === "ios" ? 60 : 8}
        style={{ flex: 1 }}
      >
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <ScrollView contentContainerStyle={{ flexGrow: 1 }} keyboardShouldPersistTaps="handled">
            <View style={styles.container}>
              <Checkmark />

              <Text style={styles.welcomeText}>
                Welcome Back to <Text style={styles.highlightText}>DO IT</Text>
              </Text>

              <Text style={styles.subText}>create an account and join us now!</Text>

              <RectangleFour
                value={fullName}
                setValue={setFullName}
                errorFullName={errorFullName}
                setErrorFullName={setErrorFullName}
                placeholder="Full Name"
              />

              <RectangleFive
                value={email}
                setValue={setEmail}
                errorEmail={errorEmail}
                setErrorEmail={setErrorEmail}
                placeholder="E-mail"
              />

              <RectangleSix
                value={password}
                setValue={setPassword}
                errorPassword={errorPassword}
                setErrorPassword={setErrorPassword}
                placeholder="Password"
              />

              {/* SignUp button component: pass loading state and onPress */}
              <SignUp onPressSubmit={handleSignUp} loading={loading} />

              {/* Optional activity indicator beside button */}
              {loading ? <ActivityIndicator size="small" style={{ marginTop: 12 }} /> : null}

              <AlreadyAccountText handleLogin={handleLogin} />

              <LoginChoiceTwo />
            </View>
          </ScrollView>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
};

export default SignupScreen;

const styles = StyleSheet.create({
  container: {
    justifyContent: "center",
    alignItems: "center",
  },
  welcomeText: {
    fontFamily: "Poppins-Medium",
    color: "#ffffff",
    fontSize: 25,
    fontWeight: "600",
    textShadowColor: "#000",
    textShadowOffset: { width: 1, height: 2 },
    textShadowRadius: 3,
    marginTop: 50,
  },
  highlightText: {
    color: "#fff",
    fontFamily: "Poppins-ExtraBold",
    fontWeight: "bold",
    textShadowColor: "#000000",
    textShadowOffset: { width: 1, height: 3 },
    textShadowRadius: 4,
  },
  subText: {
    fontSize: 16,
    color: "#ffffff",
    marginTop: 5,
    fontFamily: "Poppins-Medium",
    marginBottom: 50,
  },
});
