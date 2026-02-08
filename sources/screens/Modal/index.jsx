import { View, Text, Modal, StyleSheet, Image, TextInput, TouchableOpacity, Alert } from 'react-native'
import React, { useState } from 'react'
import DateTimePicker from '@react-native-community/datetimepicker';
import axios from 'react-native-axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

const index = ({ modalVisible, close }) => {

    // states

    // For Date Picker
    const [showDatePicker, setShowDatePicker] = useState(false);
    const [selectedDate, setSelectedDate] = useState(new Date());

    // For Time Picker
    const [showTimePicker, setShowTimePicker] = useState(false);
    const [selectedTime, setSelectedTime] = useState(new Date());

    const [task, setTask] = useState("");
    const [description, setDescription] = useState("");
    const [loading, setLoading] = useState(false);

    // Helpers
    const formatDate = (date) => {
        return date.toISOString().split("T")[0] // YYYY-MM-DD
    }

    const formatTime = (time) => {
        return time.toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit"
        })
    }

    // Functions

    const openDatePicker = () => {
        setShowDatePicker(true);
    };

    const openTimePicker = () => {
        setShowTimePicker(true);
    };

    const onDateChange = (event, date) => {
        setShowDatePicker(false); // close picker

        if (date) {
            setSelectedDate(date); // save new date
        }
    };

    const onTimeChange = (event, time) => {
        setShowTimePicker(false); // close picker

        if (time) {
            setSelectedTime(time); // save new time
        }
    };

    const createTask = async () => {
        if (!task || !description) {
            Alert.alert("Error", "All fields are required");
            return;
        }

        setLoading(true);

        try {
            const token = await AsyncStorage.getItem("token");

            if (!token) {
                Alert.alert("Error", "User not authenticated");
                return;
            }

            const payload = {
                task,
                description,
                date: formatDate(selectedDate),
                time: formatTime(selectedTime),
            };

            console.log("Sending payload", payload)

            const res = await axios.post("https://todomobileappbackend-production-777f.up.railway.app/createTask", payload, {
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`
                }
            });

            Alert.alert("Success", "Task created successfully");


            // reset form
            setTask("");
            setDescription("");
            close();

        } catch (error) {
            console.log("Create task error:", error.response?.data || error.message);
            Alert.alert("Error", error.response?.data?.message || "Something went wrong");
        } finally {
            setLoading(false);
        }
    };

    return (
        <Modal
            visible={modalVisible}
            transparent
            animationType="fade"
        >
            {showDatePicker && (
                <DateTimePicker
                    value={selectedDate}
                    mode="date"
                    display="default"
                    onChange={(e, d) => {
                        setShowDatePicker(false)
                        d && setSelectedDate(d)
                    }}
                />
            )}

            {showTimePicker && (
                <DateTimePicker
                    value={selectedTime}
                    mode="time"
                    display="default"
                    onChange={(e, t) => {
                        setShowTimePicker(false)
                        t && setSelectedTime(t)
                    }}
                />
            )}

            <View style={styles.modalOverlay}>

                <View style={styles.modalView}>
                    <View style={styles.task}>
                        <Image
                            source={require("../../assets/images/VectorInput.png")}
                            style={{
                                height: 14,
                                width: 16.54,
                                marginLeft: 12
                            }}
                        />

                        <TextInput
                            placeholder="Task"
                            value={task}
                            onChangeText={setTask}
                            style={{
                                marginLeft: 12,
                                width: 290,
                                color: "#fff"
                            }}
                        />

                    </View>

                    <View style={styles.description}>

                        <Image
                            source={require("../../assets/images/VectorDescription.png")}
                            style={{
                                height: 16,
                                width: 20,
                                marginLeft: 12,
                                marginVertical: 15
                            }}
                        />

                        <TextInput
                            placeholder="Description"
                            style={{
                                marginLeft: 12,
                                width: 290,
                                color: "#fff"
                            }}
                            multiline
                            value={description}
                            onChangeText={setDescription}
                        />

                    </View>



                    <View style={styles.pContainer}>
                        <TouchableOpacity style={styles.pBtn} onPress={openDatePicker}>
                            <Image
                                source={require("../../assets/images/Calendar.png")}
                                style={{
                                    height: 14,
                                    width: 15,
                                    marginLeft: 12
                                }}
                            />

                            <Text style={styles.pText}>Date</Text>

                        </TouchableOpacity>

                        <TouchableOpacity style={styles.pBtn} onPress={openTimePicker}>
                            <Image
                                source={require("../../assets/images/Clock.png")}
                                style={{
                                    height: 13,
                                    width: 14,
                                    marginLeft: 12
                                }}
                            />

                            <Text style={styles.pText}>Time</Text>

                        </TouchableOpacity>
                    </View>

                    <View style={styles.sContainer}>

                        <TouchableOpacity style={styles.sBtn} onPress={() => close()}>

                            <Text style={styles.sText}>cancel</Text>

                        </TouchableOpacity>

                        <TouchableOpacity style={{
                            backgroundColor: "#0EA5E9",
                            height: 42,
                            width: 155,
                            borderRadius: 5,
                            marginLeft: 12
                        }} onPress={createTask} disabled={loading}>

                            <Text style={{
                                fontFamily: "Poppins-Medium",
                                fontSize: 12,
                                letterSpacing: 2,
                                color: "#fff",
                                flexDirection: "row",
                                justifyContent: "center",
                                alignItems: "center",
                                textAlign: "center",
                                marginVertical: 10
                            }}>{loading ? "CREATING..." : "CREATE"}</Text>

                        </TouchableOpacity>

                    </View>

                </View>
            </View>
        </Modal>
    )
}

export default index

const styles = StyleSheet.create({
    modalOverlay: {
        flex: 1,
        justifyContent: "flex-end",
        backgroundColor: "#1253AA",
        height: 250,
        width: 360,
        alignItems: "center",
        marginLeft: 2
    },
    modalView: {
        backgroundColor: "#fff",
        borderRadius: 15
    },
    task: {
        backgroundColor: "#05243E",
        flexDirection: "row",
        alignItems: "center",
        height: 42,
        width: 340,
        borderRadius: 5,
        marginHorizontal: 12,
        marginVertical: 12,
        marginTop: 50
    },
    description: {
        // flexDirection: "row",
        // backgroundColor: "#05243E",
        // height: 159,
        // width: 340,
        // borderRadius: 5,
        marginHorizontal: 12,
        marginVertical: 12,
        // marginTop: 30

        backgroundColor: "#05243E",
        flexDirection: "row",
        borderRadius: 5,
        marginHorizontal: 12,
        width: 340,
        paddingBottom: 159
    },
    pContainer: {
        flexDirection: "row",
        marginVertical: 12
    },
    pBtn: {
        backgroundColor: "#05243E",
        flexDirection: "row",
        alignItems: "center",
        height: 42,
        width: 155,
        marginHorizontal: 12,
        borderRadius: 5
    },
    pText: {
        fontFamily: "Poppins-Regular",
        textAlign: "center",
        fontSize: 12,
        letterSpacing: 2,
        color: "#fff",
        marginLeft: 12
    },
    sContainer: {
        flexDirection: "row",
        justifyContent: "flex-start",
        alignItems: "center",
        marginVertical: 12
    },
    sBtn: {
        backgroundColor: "#fff",
        flexDirection: "row",
        alignItems: "center",
        height: 42,
        width: 155,
        marginHorizontal: 12,
        borderRadius: 5,
        borderColor: "#0EA5E9",
        borderWidth: 2
    },
    sText: {
        fontFamily: "Poppins-Regular",
        textAlign: "center",
        alignItems: "center",
        fontSize: 12,
        letterSpacing: 2,
        color: "#05243E",
        marginHorizontal: 49
    }
})