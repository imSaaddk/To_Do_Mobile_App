import { ScrollView, StyleSheet, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import LinearGradient from 'react-native-linear-gradient'
import HeaderHomeScreen from '../../components/HeaderHomeScreen'
import TitlesOfHomeScreenTexts from '../../components/TitlesOfHomeScreenTexts'
import RectangleTaskWithoutMark from '../../components/RectangleTaskWithoutMark'
import RectangleTwentyThree from '../../components/RectangleTwentyThree'
import AsyncStorage from '@react-native-async-storage/async-storage'
import axios from 'react-native-axios'
import { useIsFocused, useNavigation } from '@react-navigation/native'

const Home = () => {
  const isFocused = useIsFocused()
  const navigation = useNavigation()

  const [tasks, setTasks] = useState([]);
  const [user, setUser] = useState(null)

  useEffect(() => {
    if (isFocused) {
      getTasks();
      getUserData(); // 🔥 fetch user details
    }
  }, [isFocused])


  const getTasks = async () => {
    try {
      const token = await AsyncStorage.getItem("token");

      const response = await axios.get("https://todomobileappbackend-production-777f.up.railway.app/getTask", {
        headers: {
          Authorization: `Bearer ${token}`
        },
      })

      setTasks(response.data.tasks)

      console.log(response.data)

    } catch (error) {
      console.log("Error fetching tasks:", error)
    }
  }

  const getUserData = async() => {
    try {
      const storedUser = await AsyncStorage.getItem("user")

      if(storedUser) {
        setUser(JSON.parse(storedUser))
      }
    } catch (error) {
      console.log("Error fetching user:", error);
    }
  }

  const incompleteTasks = tasks.filter(task => task.taskStatus == "not-started")

  const inProgressTasks = tasks.filter(task => task.taskStatus == "in-progress")

  const completedTasks = tasks.filter(task => task.taskStatus == "completed")

  return (
    <LinearGradient colors={["#1253AA", "#05243E"]} style={{ height: "100%" }}>
      <ScrollView>
        <View style={styles.container}>

          <HeaderHomeScreen user={user} />

          <TitlesOfHomeScreenTexts isIncomplete />

          {incompleteTasks.map(task => (
            <RectangleTaskWithoutMark
              key={task._id}
              task={task}
              onPress={() =>
                navigation.navigate("TaskDetail", {
                  task // 🔥 pass full task object
                })
              }
            />
          ))}

          <TitlesOfHomeScreenTexts isInprogress />

          {inProgressTasks.map(task => (
            <RectangleTaskWithoutMark
              key={task._id}
              task={task}
              onPress={() =>
                navigation.navigate("TaskDetail", {
                  task // 🔥 pass full task object
                })
              }
            />
          ))}

          <TitlesOfHomeScreenTexts isCompleted />

          {completedTasks.map(task => (
            <RectangleTwentyThree
              key={task._id}
              task={task}
              onPress={() =>
                navigation.navigate("TaskDetail", {
                  task // 🔥 pass full task object
                })
              }
            />
          ))}

        </View>
      </ScrollView>
    </LinearGradient>
  )
}

export default Home
const styles = StyleSheet.create({
  container: {
    justifyContent: "flex-start",
    alignItems: "center"
  }
})