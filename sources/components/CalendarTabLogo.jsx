import {  Image, StyleSheet, TouchableOpacity } from 'react-native'
import React from 'react'

const CalendarTabLogo = () => {
  return (
    <TouchableOpacity style={styles.container}>
        <Image 
            source={require("../assets/images/Calendar.png")}
            style={styles.image}
        />
    </TouchableOpacity>
  )
}

export default CalendarTabLogo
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