import { View, Text, StyleSheet } from 'react-native'
import React from 'react'

const TasklistText = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Tasks List</Text>
    </View>
  )
}

export default TasklistText

const styles = StyleSheet.create({
  container: {
    justifyContent: "flex-start",
    alignItems: "flex-start"
  },
  text: {
    fontFamily: "Poppins-Regular",
    fontSize: 16,
    height: 24,
    width: 108,
    letterSpacing: 2,
    color: "#ffff",
    marginTop: 35,
    marginRight: 180,
    marginHorizontal: 25
  }
})