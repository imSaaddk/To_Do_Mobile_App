import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from "react-native";
import LinearGradient from "react-native-linear-gradient";
import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from 'react-native-axios'
import { useNavigation, useRoute } from "@react-navigation/native";


const formatDateOnly = (isoDate) => {
    if (!isoDate) return ""
    return isoDate.split("T")[0]
}

const EditTask = () => {
    const navigation = useNavigation();
    const route = useRoute();
    const task = route?.params?.task;
    if (!task) return null;

    // States for editable fields
    const [taskName, setTaskName] = useState(task.task);
    const [description, setDescription] = useState(task.description);
    const [date, setDate] = useState(task.date);
    const [time, setTime] = useState(task.time);

    const updateTask = async () => {
        try {
            const token = await AsyncStorage.getItem("token");
            if (!token) {
                Alert.alert("Error", "User not authenticated");
                return;
            }

            const response = await axios.patch(
                `https://todomobileappbackend-production-777f.up.railway.app/updateTask/${task._id}`,
                {
                    task: taskName,
                    description,
                    date,
                    time,
                },
                { headers: { Authorization: `Bearer ${token}` } }
            );

            Alert.alert("Success", "Task updated successfully");
            navigation.goBack(); // Go back to TaskDetail or Home
        } catch (error) {
            console.log(error.response?.data || error.message);
            Alert.alert("Error", "Failed to update task");
        }
    };

    return (
        <LinearGradient colors={["#1253AA", "#05243E"]} style={{ flex: 1 }}>
            <View style={styles.container}>
                <TextInput
                    style={styles.input}
                    value={taskName}
                    onChangeText={setTaskName}
                    placeholder="Task Name"
                />
                <TextInput
                    style={styles.input}
                    value={description}
                    onChangeText={setDescription}
                    placeholder="Description"
                    multiline
                />
                <TextInput
                    style={styles.input}
                    value={formatDateOnly(task.date)}
                    onChangeText={setDate}
                    placeholder="YYYY-MM-DD"
                />
                <TextInput
                    style={styles.input}
                    value={time}
                    onChangeText={setTime}
                    placeholder="HH:MM"
                />

                <TouchableOpacity style={styles.btn} onPress={updateTask}>
                    <Text style={styles.btnText}>Save</Text>
                </TouchableOpacity>
            </View>
        </LinearGradient>
    );
};

export default EditTask;

const styles = StyleSheet.create({
    container: { flex: 1, padding: 20 },
    input: {
        backgroundColor: "#fff",
        borderRadius: 8,
        padding: 10,
        marginBottom: 15,
    },
    btn: {
        backgroundColor: "#05243E",
        padding: 15,
        borderRadius: 10,
        alignItems: "center",
    },
    btnText: { color: "#fff", fontSize: 16 },
});
