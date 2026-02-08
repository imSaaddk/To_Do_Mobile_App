import { TouchableOpacity, Image, StyleSheet } from 'react-native'
import React from 'react'

const SettingsTabLogo = () => {
  return (
    <TouchableOpacity style={styles.container}>
        <Image
            source={require("../assets/images/Settings.png")}
            style={styles.image}
            resizeMode="cover"
        />
    </TouchableOpacity>
  )
}

export default SettingsTabLogo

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