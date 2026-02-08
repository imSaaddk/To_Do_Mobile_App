import { View, Image, StyleSheet } from 'react-native'
import React from 'react'

const Checkmark = () => {
  return (
    <View style={styles.container}>
      <Image 
        source={require("../assets/images/Checkmark.png")}
        style={styles.logo}
      />
    </View>
  )
}

export default Checkmark

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "flex-start",
        alignItems: "center"
    },
    logo: {
        height: 83,
        width: 83,
        marginTop: 30
    }
})