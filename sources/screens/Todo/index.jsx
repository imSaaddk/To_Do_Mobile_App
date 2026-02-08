import { View, Text, StyleSheet, TouchableOpacity, Image, KeyboardAvoidingView, TouchableWithoutFeedback, ScrollView, Keyboard } from 'react-native'
import React, { useState, useEffect } from 'react'
import axios from 'react-native-axios'
import { useIsFocused } from '@react-navigation/native'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { useBottomTabBarHeight } from '@react-navigation/bottom-tabs'
import { Platform } from 'react-native'
import LinearGradient from 'react-native-linear-gradient'
import RectangleFifteen from '../../components/RectangleFifteen'
import TasklistText from '../../components/TasklistText'
import RectangleTaskWithoutMark from '../../components/RectangleTaskWithoutMark'
import Modal from '../Modal'
// import { width, height, totalSize } from 'react-native-dimension';
// import {userTasks} from "../../utils/dummydata"
const Todo = () => {
  const tabBarHeight = useBottomTabBarHeight()

  const [modalVisible, setModalVisible] = useState(false)
  const [tasks, setTasks] = useState([])       // ✅ store backend tasks
  const [loading, setLoading] = useState(true) // optional but recommended
  const [searchText, setSearchText] = useState("");


  const isFocused = useIsFocused()

  // console.log(isFocused)

  const filteredTasks = tasks.filter(task =>
    task.task.toLowerCase().includes(searchText.toLowerCase())
  );


  const getTasks = async () => {
    try {
      setLoading(true)

      // 1️⃣ Get token (required by middleware)
      const token = await AsyncStorage.getItem("token")

      if (!token) {
        console.log("❌ No token found")
        return
      }

      // 2️⃣ Call backend API
      const response = await axios.get(
        "https://todomobileappbackend-production-777f.up.railway.app/getTask", // 🔴 replace with your IP & port
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )

      // 3️⃣ Save tasks to state
      setTasks(response.data.tasks)

    } catch (error) {
      console.log("⚠️ Error fetching tasks:", error.response?.data || error.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    getTasks()
  }, [isFocused])


  return (
    <LinearGradient colors={["#1253AA", "#05243E"]} style={{ height: "100%" }}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 60 : 8}
        style={{ flex: 1 }}
      >
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <View style={styles.container}>
            <ScrollView
              contentContainerStyle={{ flexGrow: 1, paddingBottom: tabBarHeight + 20 }}
              keyboardShouldPersistTaps="handled"
            >

              <RectangleFifteen searchText={searchText} setSearchText={setSearchText} />

              <TasklistText />

              {loading ? (
                <Text style={{ color: "white", marginTop: 20 }}>Loading tasks...</Text>
              ) : filteredTasks.length === 0 ? (
                <Text style={{ color: "white", marginTop: 20, marginLeft: 30 }}>No tasks found</Text>
              ) : (
                filteredTasks.map((task) => (
                  <RectangleTaskWithoutMark
                    key={task._id}
                    task={task}
                  />
                ))
              )}


            </ScrollView>

            <View style={styles.subContainer}>

              <TouchableOpacity style={styles.btn} modalVisible onPress={() => setModalVisible(true)}>
                <Image
                  source={require("../../assets/images/Plus.png")}
                  resizeMode="cover"
                  style={styles.Image}
                />
              </TouchableOpacity>

            </View>

            <Modal
              modalVisible={modalVisible}
              close={() => {
                setModalVisible(false)
                getTasks() // refresh task list
              }}

            />

          </View>

        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>

    </LinearGradient>
  )
}

export default Todo
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "flex-start",
    alignItems: "center"
  },
  subContainer: {
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row"
  },
  btn: {
    position: "absolute",
    height: 50,
    width: 50,
    backgroundColor: "#63D9F3",
    borderRadius: 50,
    left: 95,
    // marginLeft: 230,
    // marginTop: 50,
    // left: 120,
    bottom: 100
  },
  Image: {
    height: 17.15,
    width: 17.15,
    margin: 16
  }
})