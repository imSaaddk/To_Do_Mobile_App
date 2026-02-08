import { View, Text, TouchableOpacity, Image, StyleSheet, Alert } from 'react-native'
import Icons from 'react-native-vector-icons/Ionicons'
import React from 'react'
import LinearGradient from 'react-native-linear-gradient'
import TaskDetailScreenHeader from '../../components/TaskDetailScreenHeader'
import AsyncStorage from '@react-native-async-storage/async-storage'
import axios from 'react-native-axios'
import { useNavigation, useRoute } from '@react-navigation/native'


const formatDateOnly = (isoDate) => {
  if (!isoDate) return ""
  return isoDate.split("T")[0]
}


const index = () => {
  const navigation = useNavigation()
  const route = useRoute()

  const task = route?.params?.task
  if (!task) return null

  const deleteTask = async () => {
    try {
      const token = await AsyncStorage.getItem("token")

      if (!token) {
        Alert.alert("Error", "User not authenticated")
        return
      }

      await axios.delete(
        `https://todomobileappbackend-production-777f.up.railway.app/deleteTask/${task._id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )

      Alert.alert("Success", "Task deleted successfully")

      navigation.goBack()

    } catch (error) {
      console.log("Delete error:", error.response?.data || error.message)
      Alert.alert("Error", "Failed to delete task")
    }
  }

  // const pinTask = async () => {
  //   try {
  //     const token = await AsyncStorage.getItem("token");

  //     if (!token) {
  //       Alert.alert("Error", "not authenticated")
  //       return
  //     }

  //     const response = await axios.patch(`http://todomobileappbackend-production-777f.up.railway.app/pinTask/${task._id}`, {},
  //       {
  //         headers: {
  //           Authorization: `Bearer ${token}`
  //         },
  //       }
  //     )

  //     Alert.alert("Success", response.data.message)
  //     navigation.goBack()

  //   } catch (error) {
  //     Alert.alert("Error", "Failed to pin task")
  //   }
  // }

  const changeStatus = async (newStatus) => {
    try {
      const token = await AsyncStorage.getItem("token");

      if (!token) {
        Alert.alert("Error", "User not authenticated");
        return;
      }

      await axios.patch(
        `https://todomobileappbackend-production-777f.up.railway.app/changeStatus/${task._id}`,
        { taskStatus: newStatus },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      Alert.alert("Success", "Task status updated");

      navigation.goBack(); // 🔥 VERY IMPORTANT

    } catch (error) {
      console.log("Change status error:", error.response?.data || error.message);
      Alert.alert("Error", "Failed to update status");
    }
  };

  return (
    <LinearGradient colors={["#1253AA", "#05243E"]} style={{ height: "100%" }}>

      <View>

        <TaskDetailScreenHeader />

        <View style={styles.container}>

          <Text style={styles.titleText}>{task.task}</Text>

          <TouchableOpacity style={styles.editBtn} onPress={() => navigation.navigate("EditTask", { task })}>

            <Image
              source={require("../../assets/images/Pencilsquare.png")}
              style={styles.editIcon}
            />

          </TouchableOpacity>

        </View>

        <View style={styles.main}>

          <Image
            source={require("../../assets/images/Calendar.png")}
            style={styles.cldIcon}
          />

          <Text style={styles.cldText}>{formatDateOnly(task.date)} {"| "}</Text>

          <Image
            source={require("../../assets/images/Clock.png")}
            style={styles.timeIcon}
          />

          <Text style={styles.timeText}>{task.time}</Text>
        </View>

        <View style={styles.line}>

        </View>

        <View style={styles.textContainer}>

          <Text style={styles.textLip}>
            {task.description}
          </Text>

        </View>

      </View>

      <View style={styles.btnContainer}>

        {/* Row 1 */}
        <View style={styles.btnRow}>
          <TouchableOpacity style={styles.btn} onPress={() => navigation.goBack()}>
            <Image
              source={require("../../assets/images/Checkmarkvector.png")}
              style={{ height: 20, width: 20 }}
            />
            <Text style={styles.btnText}>Done</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.btn} onPress={deleteTask}>
            <Image
              source={require("../../assets/images/Trash.png")}
              style={{ height: 20, width: 20 }}
            />
            <Text style={styles.btnText}>Delete</Text>
          </TouchableOpacity>

          {/* <TouchableOpacity style={styles.btn} onPress={pinTask}>
            <Image
              source={require("../../assets/images/Pin.png")}
              style={{ height: 20, width: 20 }}
            />
            <Text style={styles.btnText}>{task.isPinned ? "Unpin" : "Pin"}</Text>
          </TouchableOpacity> */}

          <TouchableOpacity
            style={styles.btn}
            onPress={() =>
              Alert.alert(
                "Change Status",
                "Select new task status",
                [
                  {
                    text: "Not Started",
                    onPress: () => changeStatus("not-started"),
                  },
                  {
                    text: "In Progress",
                    onPress: () => changeStatus("in-progress"),
                  },
                  {
                    text: "Completed",
                    onPress: () => changeStatus("completed"),
                  },
                  {
                    text: "Cancel",
                    style: "cancel",
                  },
                ]
              )
            }
          >
            <Icons name="stats-chart" size={25} color="blue" />
            <Text style={styles.changeStatusText}>Change Status</Text>
          </TouchableOpacity>


          {/* <TouchableOpacity style={styles.btn}>
            <Icons name="stats-chart" size={25} color="blue" />
            <Text style={styles.changeStatusText}>Change Status</Text>
          </TouchableOpacity> */}
        </View>

        {/* Row 2 */}
        {/* <View style={styles.btnRow}>

        </View> */}

      </View>


    </LinearGradient>
  )
}

export default index

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 70
  },
  titleText: {
    fontFamily: "Poppins-Medium",
    fontSize: 18,
    letterSpacing: 2,
    color: "#ffff",
    alignItems: "center",
    marginLeft: 32
  },
  editBtn: {
    height: 16,
    width: 20.27,
    marginLeft: 15
  },
  editIcon: {
    height: 16,
    width: 20.27
  },
  main: {
    flexDirection: "row",
    alignItems: "center"
  },
  cldIcon: {
    height: 11,
    width: 10.21,
    marginLeft: 32
  },
  cldText: {
    fontFamily: "Poppins-Light",
    fontSize: 14,
    color: "#fff",
    letterSpacing: 2,
    marginLeft: 5
  },
  timeIcon: {
    height: 11,
    width: 11
  },
  timeText: {
    fontFamily: "Poppins-Light",
    fontSize: 14,
    color: "#fff",
    letterSpacing: 2,
    marginLeft: 5
  },
  line: {
    borderBottomWidth: 1,
    borderBottomColor: "#FFf",
    opacity: 0.25,
    width: 292.01,
    marginHorizontal: 32,
    marginVertical: 35
  },
  textContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginHorizontal: 32
  },
  textLip: {
    fontFamily: "Poppins-Medium",
    fontSize: 14,
    color: "#Fff",
    letterSpacing: 2
  },
  btnContainer: {
    // flexDirection: "row",
    // justifyContent: "space-around",
    alignItems: "center",
    marginTop: 60,
    marginHorizontal: 25,
    elevation: 5
  },
  btn: {
    height: 71,
    width: 88,
    backgroundColor: "#05243E",
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    marginHorizontal: 8,
    shadowColor: "#fff",
    shadowOffset: { width: 3, height: 3 },
    shadowRadius: 5,
    shadowOpacity: 0.5,
    elevation: 5
  },
  btnRow: {
    flexDirection: "row",
    justifyContent: "space-evenly",
    marginBottom: 15,
  },
  changeStatusText: {
    fontFamily: "Poppins-Medium",
    fontSize: 12,
    color: "#fff",
    letterSpacing: 2,
    textAlign: "center",
  },
  btnText: {
    fontFamily: "Poppins-Medium",
    fontSize: 14,
    color: "#fff",
    letterSpacing: 2
  }
})