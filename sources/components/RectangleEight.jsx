import { StyleSheet, Text, TouchableOpacity } from 'react-native'
import React from 'react'

const RectangleEight = ({ onPress }) => {
  return (
    <TouchableOpacity 
      style={styles.rectangle}
      onPress={onPress}
    >
      <Text style={styles.text}>sign in</Text>
    </TouchableOpacity>
  )
}

export default RectangleEight

const styles = StyleSheet.create({
  rectangle: {
    justifyContent: "center",
    alignItems: "center",
    width: 280,
    height: 42,
    backgroundColor: "#0EA5E9",
    borderRadius: 10,
    marginHorizontal: 9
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