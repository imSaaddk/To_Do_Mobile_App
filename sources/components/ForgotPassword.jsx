import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'

const ForgotPassword = () => {
  return (
    <View style= {styles.container}>

      <TouchableOpacity style={styles.btn}>

        <Text style={styles.btnText}>forget password?</Text>

      </TouchableOpacity>

    </View>
  )
}

export default ForgotPassword

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  btn: {
    flexDirection: "row",
    justifyContent: "flex-end",
    alignItems: "center",
    width: "100%",
    marginTop: 20,
    marginRight: 50
  },
  btnText: {
    fontFamily: "Poppins-Medium",
    fontSize: 14,
    color: "#bcd4ef",
    letterSpacing: 1,
    textDecorationLine: "underline",
    opacity: 0.6,
    marginRight: 6
  }
})