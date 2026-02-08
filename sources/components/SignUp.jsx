import { View, Text, StyleSheet, TouchableOpacity } from 'react-native'
import React from 'react'

const SignUp = ( {onPressSubmit} ) => {
  return (
    <TouchableOpacity style={styles.rectangle} onPress={onPressSubmit}>
      <Text style={styles.text}>sign up</Text>
    </TouchableOpacity>
  )
}

export default SignUp

const styles = StyleSheet.create({
  rectangle: {
    justifyContent: "center",
    alignItems: "center",
    width: 280,
    height: 42,
    backgroundColor: "#0EA5E9",
    borderRadius: 10,
    marginHorizontal: 9,
    marginTop: 35
  },
  text: {
    fontFamily: "Poppins-Medium",
    fontSize: 18,
    width: 101,
    height: 25.04,
    color: "#fff",
    letterSpacing: 2
  }
})