import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native'
import React from 'react'

const LoginChoiceTwo = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Sign Up with:</Text>

      <View style={styles.iconContainer}>
        <TouchableOpacity style={styles.iconButton}>
          <Image
            source={require('../assets/images/Apple_Logo.png')}
            style={styles.icon}
          />
        </TouchableOpacity>

        <TouchableOpacity style={styles.iconButton}>
          <Image
            source={require('../assets/images/Google.png')}
            style={styles.icon}
          />
        </TouchableOpacity>
      </View>
    </View>
  )
}

export default LoginChoiceTwo

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 50,
    marginRight: 80
  },
  text: {
    fontFamily: 'Poppins-Regular',
    fontSize: 14,
    color: '#FFFFFF',
    opacity: 0.7,
    letterSpacing: 0.5,
    marginRight: 10,
  },
  iconContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12, // adds even space between Apple & Google buttons
  },
  iconButton: {
    backgroundColor: '#FFFFFF',
    height: 45,
    width: 45,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 3,
    elevation: 3, // for Android shadow
  },
  icon: {
    height: 22,
    width: 22,
    resizeMode: 'contain',
  },
})