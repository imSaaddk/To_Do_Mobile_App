import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native'
import React from 'react'
import ImagePicker from 'react-native-image-crop-picker';



const ProfileDP = ({ user, setProfileImage, profileImage }) => {

  const openGallery = async () => {
    try {
      const image = await ImagePicker.openPicker({
        width: 300,
        height: 300,
        cropping: true,
        cropperCircleOverlay: true,
        compressImageQuality: 0.7,
        mediaType: 'photo',
      });

      setProfileImage({
        uri: image.path,
        type: image.mime,
        name: "profile.jpg",
      });

    } catch (error) {
      if (error.code !== 'E_PICKER_CANCELLED') {
        console.log('Image picker error:', error);
      }
    }
  };

  const imageUrl = user?.profileImage
    ? `http://192.168.100.8:3000${user.profileImage}`
    : null;

  return (
    <View style={styles.container}>

      <Image
        source={
          profileImage
            ? { uri: profileImage.uri }
            : imageUrl
              ? { uri: imageUrl }
              : require("../assets/images/User.jpg")
        }
        style={styles.icon}
      />

      <TouchableOpacity onPress={openGallery}>
        <Text style={styles.btnTex}>Edit</Text>
      </TouchableOpacity>

      <Text style={styles.text}>{user?.fullName || "Loading..."}</Text>
      <Text style={styles.text}>{user?.email || ""}</Text>

    </View>
  )
}

export default ProfileDP

const styles = StyleSheet.create({
  container: {
    justifyContent: "center",
    alignItems: "center",
    marginTop: 30
  },
  icon: {
    height: 100,
    width: 100,
    borderRadius: 50,
    marginBottom: 15
  },
  text: {
    fontFamily: "Poppins-Medium",
    color: "#0EA5E9",
    fontWeight: "bold",
    fontSize: 14,
    letterSpacing: 2
  },
  btnTex: {
    color: "#FFF",
    fontFamily: "Poppins-Medium",
    letterSpacing: 1
  }
})