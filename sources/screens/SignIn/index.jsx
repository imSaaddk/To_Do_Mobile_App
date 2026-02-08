import { 
  View, StyleSheet, Image, KeyboardAvoidingView, TouchableWithoutFeedback, 
  ScrollView, Keyboard, Alert, Platform, ActivityIndicator 
} from 'react-native';
import React, { useState, useEffect } from 'react';
import LinearGradient from 'react-native-linear-gradient';
import axios from 'react-native-axios'
import AsyncStorage from '@react-native-async-storage/async-storage';

import WelcomeText from '../../components/WelcomeText';
import RectangleFive from '../../components/RectangleFive';
import RectangleSix from '../../components/RectangleSix';
import ForgotPassword from '../../components/ForgotPassword';
import RectangleEight from '../../components/RectangleEight';
import Question from '../../components/Question';
import LoginChoice from '../../components/LoginChoice';

const SignInScreen = ({ navigation }) => {

  // States
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorEmail, setErrorEmail] = useState(false);
  const [errorPassword, setErrorPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  // Backend URL (replace with your LAN IP if using a physical device)
  const BACKEND_URL = "https://todomobileappbackend-production-777f.up.railway.app/api/auth/login";

  // Clear errors as user types
  useEffect(() => { if (email && errorEmail) setErrorEmail(false); }, [email]);
  useEffect(() => { if (password && errorPassword) setErrorPassword(false); }, [password]);

  // Login function
  const handleSignIn = async () => {
    // Client-side validation
    if (email.trim() === "") { setErrorEmail(true); return; }
    if (password.trim() === "") { setErrorPassword(true); return; }

    setLoading(true);

    try {
      const payload = { email: email.trim(), password };

      // Send POST request
      const response = await axios.post(BACKEND_URL, payload, {
        headers: { 'Content-Type': 'application/json' },
        timeout: 10000
      });

      // On success
      if (response.status === 200 || response.status === 201) {
        const data = response.data;
        console.log("Login response:", data);

        // console.log(response.data.token)

        if (!data.token) {
          Alert.alert("Login failed", "Token not returned from server");
          setLoading(false);
          return;
        }

        // Save token to AsyncStorage
        await AsyncStorage.setItem('token', data.token);

        //  Save User to AsynStorage
        await AsyncStorage.setItem('user', JSON.stringify(data.user));

        console.log(response.data.token)

        // Navigate to Home and reset navigation stack
        navigation.reset({
          index: 0,
          routes: [{ name: 'BottomTab' }],
        });

      } else {
        Alert.alert("Login failed", "Unexpected server response.");
      }

    } catch (err) {
      console.log("Login error:", err);

      if (err.response) {
        const serverMsg = err.response.data?.message || JSON.stringify(err.response.data);
        Alert.alert("Login failed", serverMsg);
      } else if (err.request) {
        Alert.alert("Network error", "Could not reach the server. Check backend and network.");
      } else {
        Alert.alert("Error", err.message || "An unknown error occurred");
      }

    } finally {
      setLoading(false);
    }
  }

  const handleRegisterPage = () => {
    navigation.navigate("SignUp");
  }

  return (
    <LinearGradient colors={["#1253AA", "#05243E"]} style={{ flex: 1 }}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 60 : 8}
        style={{ flex: 1 }}
      >
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <ScrollView
            contentContainerStyle={{ flexGrow: 1 }}
            keyboardShouldPersistTaps="handled"
          >
            <View style={styles.container}>
              <Image
                source={require("../../assets/images/Checkmark.png")}
                style={styles.checkMarkImage}
                resizeMode="cover"
              />

              <WelcomeText />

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

              <ForgotPassword />

              <RectangleEight onPress={handleSignIn} disabled={loading} />

              {loading && <ActivityIndicator style={{ marginTop: 12 }} size="large" color="#fff" />}

              <Question onPressSignUp={handleRegisterPage} />

              <LoginChoice />
            </View>
          </ScrollView>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>
    </LinearGradient>
  )
}

export default SignInScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "flex-start",
    alignItems: "center"
  },
  checkMarkImage: {
    marginTop: 30,
    height: 83,
    width: 83
  }
});
