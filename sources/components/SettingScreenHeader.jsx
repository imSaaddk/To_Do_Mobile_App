import { View, Text, TouchableOpacity, Image, StyleSheet } from 'react-native'
import React from 'react'

const SettingScreenHeader = () => {
  return (
    <View style={styles.container}>
      {/* <TouchableOpacity style={styles.btn}>
        <Image
          source={require("../assets/images/AngleLeft.png")}
          resizeMode="cover"
          style={styles.image}
        />
      </TouchableOpacity> */}

      <View style={styles.subContainer}>
        <Text style={styles.text}>Settings</Text>
      </View>
    </View>
  )
}

export default SettingScreenHeader
const styles = StyleSheet.create({
  container: {
    justifyContent: "flex-start",
    alignItems: "center",
    flexDirection: "row",
    marginTop: 25
  },
  // btn: {
  //   backgroundColor: "#fff",
  //   height: 30,
  //   width: 30,
  //   borderRadius: 50,
  //   marginLeft: 25
  //   // marginHorizontal: 25
  // },
  image: {
    color: "#63D9F3",
    height: 16,
    width: 11.83,
    margin: 7
  },
  subContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center"
  },
  text: {
    fontFamily: "Poppins-Medium",
    fontSize: 25,
    color: "#fff",
    height: 48,
    width: 123,
    top: 5
  }
})