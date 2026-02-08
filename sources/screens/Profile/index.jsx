import { View, Text, KeyboardAvoidingView, TouchableWithoutFeedback, ScrollView, Platform, Keyboard, TouchableOpacity, Image, StyleSheet } from 'react-native'
import React, { useCallback, useEffect, useState } from 'react'
import { useFocusEffect } from "@react-navigation/native";
import LinearGradient from 'react-native-linear-gradient'
import ProfileDP from '../../components/ProfileDP'
import AsyncStorage from '@react-native-async-storage/async-storage'
import FullNameInputForProfile from '../../components/FullNameInputForProfile'
import UpdateBTN from '../../components/UpdateBTN'
import BackBtn from '../../components/BackBtn'
import axios from 'react-native-axios';


const index = () => {

  const [user, setUser] = useState(null);
  const [fullName, setFullName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [profileImage, setProfileImage] = useState(null);



  // useEffect(() => {
  //   getUser()
  // }, [])

  useFocusEffect(
    React.useCallback(() => {
      getUser();
    }, [])
  );

  const getUser = async () => {
    try {
      const storedUser = await AsyncStorage.getItem("user")

      if (storedUser) {
        const parsedUser = JSON.parse(storedUser)

        setUser(parsedUser)
        setFullName(parsedUser.fullName)
        setEmail(parsedUser.email) // original email
      }
    } catch (error) {
      console.log("Error loading user", error)
    }
  }

  const handleUpdateProfile = async () => {

    // console.log("🔥 updateProfile hit");

    try {
      const token = await AsyncStorage.getItem("token");

      const formData = new FormData();

      let hasChanges = false;

      // ✅ Update Full Name (only if changed)
      if (fullName && fullName !== user?.fullName) {
        formData.append("fullName", fullName);
        hasChanges = true;
      }

      // ✅ Update Password (only if user entered something)
      if (password.trim().length > 0) {
        formData.append("password", password);
        hasChanges = true;
      }

      // ✅ Update Profile Image (only if selected)
      if (profileImage) {
        formData.append("profileImage", {
          uri: profileImage.uri,
          type: profileImage.type,
          name: profileImage.name,
        });
        hasChanges = true;
      }

      // ❌ Nothing changed
      if (!hasChanges) {
        alert("No changes to update ❗");
        return;
      }

      // console.log("IMAGE DATA:", profileImage);

      const response = await axios.patch(
        "https://todomobileappbackend-production-777f.up.railway.app/api/auth/updateProfile",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );

      console.log(response.data)

      // ✅ Save updated user
      await AsyncStorage.setItem(
        "user",
        JSON.stringify(response.data.user)
      );

      setUser(response.data.user);

      // reset fields
      setPassword("");
      setProfileImage(null);

      alert("Profile updated successfully ✅");

    } catch (error) {
      console.log("Update profile error:", error.response || error);
      alert("Profile update failed ❌");
    }
  };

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

            <View>

              <BackBtn />

              <ProfileDP
                user={user}
                profileImage={profileImage}
                setProfileImage={setProfileImage}
              />

              <FullNameInputForProfile
                placeholder="Full Name"
                value={fullName}
                onChangeText={setFullName}
              />

              <FullNameInputForProfile
                placeholder="Email"
                value={email}
                onChangeText={setEmail}
                editable={false}
              />

              <FullNameInputForProfile
                placeholder="Password"
                value={password}
                onChangeText={setPassword}
              />

              <UpdateBTN onPress={handleUpdateProfile} />

            </View>

          </ScrollView>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>
    </LinearGradient>
  )
}

export default index