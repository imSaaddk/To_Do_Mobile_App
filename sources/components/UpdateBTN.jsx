import { View, Text, TouchableOpacity, StyleSheet } from 'react-native'
import React from 'react'

const UpdateBTN = ({ onPress }) => {
  return (
    <View style={styles.container}>
      
        <TouchableOpacity style={styles.btn} onPress={onPress}>

            <Text style={styles.btnText}>Update</Text>

        </TouchableOpacity>

    </View>
  )
}

export default UpdateBTN
const styles = StyleSheet.create({
    container: {
        justifyContent: "center",
        alignItems: "center"
    },
    btn: {
        height: 50,
        width: 150,
        backgroundColor: "#0EA5E9",
        borderRadius: 20,
        marginTop: 50
    },
    btnText: {
        color: "#fff",
        fontFamily: "Poppins-Medium",
        fontSize: 16,
        letterSpacing: 2,
        textAlign: "center",
        marginVertical: 12
    }
})