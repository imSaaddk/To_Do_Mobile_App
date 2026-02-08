import { View, Text, TouchableOpacity, Image, StyleSheet } from 'react-native'
import React from 'react'
import { useNavigation } from '@react-navigation/native'

const TaskDetailScreenHeader = () => {
  const navigation = useNavigation()

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.btn} onPress={() => navigation.goBack()}>
        <Image
          source={require("../assets/images/AngleLeft.png")}
          resizeMode="cover"
          style={styles.image}
        />
      </TouchableOpacity>

      <View style={styles.subContainer}>
        <Text style={styles.text}>Task Details</Text>
      </View>
    </View>
  )
}

export default TaskDetailScreenHeader
const styles = StyleSheet.create({
  container: {
    justifyContent: "flex-start",
    alignItems: "center",
    flexDirection: "row",
    marginTop: 25
  },
  btn: {
    marginLeft: 25
    // marginHorizontal: 25
  },
  image: {
    color: "#63D9F3",
    height: 17,
    width: 9.91,
    margin: 7
  },
  subContainer: {
    flexDirection: "row",
    alignItems: "flex-start"   
  },
  text: {
    fontFamily: "Poppins-Medium",
    fontSize: 16,
    color: "#fff",
    height: 48,
    width: 123,
    top: 10,
    marginLeft: 10,
    textAlign: "center",
    paddingTop: 4
  }
})