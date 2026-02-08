import { View, Text, TouchableOpacity, Image, StyleSheet } from 'react-native'
import React from 'react'
import { useNavigation } from '@react-navigation/native'

const BackBtn = () => {

  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.btn} onPress={() => navigation.goBack()}>

        <Image 
            source={require("../assets/images/AngleLeft.png")}
            style={styles.img}
        />

      </TouchableOpacity>
    </View>
  )
}

export default BackBtn
const styles = StyleSheet.create({
    container: {
        justifyContent: "center",
        alignItems: "flex-start"
    },
    btn: {
        backgroundColor: "#fff",
        height: 30,
        width: 30,
        borderRadius: 50,
        marginLeft: 25,
        marginTop: 20
    },
    img: {
        height: 16,
        width: 11.83,
        marginHorizontal: 8,
        marginVertical: 6
    }
})