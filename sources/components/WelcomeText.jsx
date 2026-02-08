import { View, Text, StyleSheet } from 'react-native'
import React from 'react'

const WelcomeText = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.welcomeText}>
        Welcome Back to{' '}
        <Text style={styles.highlightText}>DO IT</Text>
      </Text>
      <Text style={styles.subText}>Have another productive day !</Text>
    </View>
  );
};

export default WelcomeText;

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
    marginTop: 40,
    // backgroundColor: "green" 
  },
  welcomeText: {
    fontFamily: "Poppins-Medium",
    color: "#ffffff",
    fontSize: 25,
    fontWeight: 600,
    textShadowColor: "#000",
    textShadowOffset: { width: 1, height: 2 },
    textShadowRadius: 3,
  },
  highlightText: {
    color: "#fff",
    fontFamily: "Poppins-ExtraBold",
    fontWeight: "bold",
    textShadowColor: '#000000',
    textShadowOffset: { width: 1, height: 3 },
    textShadowRadius: 4,
  },
  subText: {
    fontSize: 18,
    color: "#ffffff",
    marginTop: 5,
    fontFamily: "Poppins-Medium",
    marginBottom: 50
  }
})