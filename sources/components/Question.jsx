import { View, Text, StyleSheet, TouchableOpacity } from 'react-native'
import React from 'react'

const Question = ( {onPressSignUp} ) => {
  return (
    <View style={styles.container}>
      <Text style={styles.whiteText}>
        Don't have an account?{' '}
        <TouchableOpacity onPress={onPressSignUp}>
          <Text style={styles.btnText}>sign up</Text>
        </TouchableOpacity>
      </Text>
    </View>
  )
}

export default Question

const styles = StyleSheet.create({
  container: {
    justifyContent: "center",
    alignItems: "center"
  },
  whiteText: {
    fontFamily: "Poppins-Medium",
    fontSize: 14,
    height: 31,
    width: 283,
    color: "#fff",
    letterSpacing: 1,
    marginLeft: 35,
    marginBottom: 45,
    marginTop: 5
  },
  btnText: {
    fontFamily: "Poppins-Medium",
    fontSize: 14,
    color: "#63d9f3",
    letterSpacing: 1,
    paddingTop: 14
  }

})