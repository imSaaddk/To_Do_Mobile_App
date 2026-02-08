import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native'
import React from 'react'

const formatDateOnly = (isoDate) => {
  if (!isoDate) return ""
  return isoDate.split("T")[0]
}


// const formatDateTime = (timestamp) => {
//   if (!timestamp) return ""

//   const dateObj = new Date(timestamp)

//   const date = dateObj.toLocaleDateString("en-GB", {
//     day: "2-digit",
//     month: "short",
//     year: "numeric",
//     timeZone: "UTC" // 🔥 IMPORTANT
//   })

//   const time = dateObj.toLocaleTimeString("en-US", {
//     hour: "2-digit",
//     minute: "2-digit",
//     hour12: true,
//     timeZone: "UTC" // 🔥 IMPORTANT
//   })

//   return `${date} | ${time}`
// }


const RectangleTaskWithoutMark = ({
  task,
  onPress
}) => {
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.7}>
      <View style={styles.container}>
        <View style={styles.rectangle}>
          <View style={styles.textContainer}>
            <Text style={styles.title} numberOfLines={1}>{task.task}</Text>

            <Text style={styles.time}>
              {formatDateOnly(task.date)} | {task.time}
            </Text>
          </View>

          <Image
            source={require("../assets/images/ArrowVector.png")}
            style={styles.arrow}
          />
        </View>
      </View>
    </TouchableOpacity>
  )
}


export default RectangleTaskWithoutMark

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    marginTop: 16
  },
  rectangle: {
    backgroundColor: "#FFFFFF",
    height: 64,
    width: 300,
    borderRadius: 8,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    elevation: 2 // Android shadow
  },
  textContainer: {
    flex: 1,
    justifyContent: "center",
    marginVertical: 12
  },
  title: {
    fontFamily: "Poppins-Medium",
    fontSize: 14,
    color: "#000",
    fontWeight: "bold",
    letterSpacing: 0.5
  },
  description: {
    fontFamily: "Poppins-Regular",
    fontSize: 12,
    color: "#555",
    fontWeight: "bold",
    marginTop: 2
  },
  time: {
    fontFamily: "Poppins-Regular",
    fontSize: 11,
    color: "#777",
    fontWeight: "bold",
    marginTop: 2,
    letterSpacing: 0.3
  },
  arrowContainer: {
    height: "100%",
    width: 40,
    justifyContent: "center",
    alignItems: "center"
  },
  arrow: {
    height: 16,
    width: 11,
    marginRight: 15
  }
})
