import { View, Text, TouchableOpacity, Image, StyleSheet } from 'react-native'
import React from 'react'

const TodoListTabLogo = () => {
  return (
    <TouchableOpacity style={styles.container}>
        <Image 
            source={require("../assets/images/Todolist.png")}
            style={styles.image}
            resizeMode="cover"
        />
    </TouchableOpacity>
  )
}

export default TodoListTabLogo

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