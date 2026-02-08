import { View, Text, TouchableOpacity, Image, StyleSheet } from 'react-native'
import React from 'react'

const HomeTabLogo = () => {
  return (
    <TouchableOpacity style={styles.container}>
        <Image
            source={require("../assets/images/Home.png")}
            style={styles.image}
            resizeMode="cover"
        />
    </TouchableOpacity>
  )
}

export default HomeTabLogo

const styles = StyleSheet.create({
    container: {
        justifyContent: "center",
        alignItems: "center"
    },
    image: {
        height: 30,
        width: 33
    }
})