import React, { useState } from "react";
import {
  Alert,
  FlatList,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [taskText, setTaskText] = useState("");

  const addTask = () => {
    const text = taskText.trim();
    if (!text) {
      Alert.alert("Cannot add an empty task, type something.");
      return;
    }
    setTasks([...tasks, { id: `${tasks.length + 1}`, text, done: false }]);
    setTaskText("");
    Keyboard.dismiss();
  };

  const toggleTask = (id) => {
    setTasks(tasks.map((t) => t.id === id ? { ...t, done: !t.done } : t));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  const renderItem = ({ item }) => (
    <View style={styles.itemRow}>
      <TouchableOpacity onPress={() => toggleTask(item.id)} style={styles.checkbox}>
        <Text style={styles.checkboxText}>{item.done ? "✅" : "⬜"}</Text>
      </TouchableOpacity>
      <Text
        style={[styles.itemText, item.done && styles.itemTextDone]}
        onPress={() => toggleTask(item.id)}
        numberOfLines={2}
      >
        {item.text}
      </Text>
      <TouchableOpacity onPress={() => deleteTask(item.id)} style={styles.deleteBtn}>
        <Text style={styles.deleteText}>Delete</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === "ios" ? "padding" : undefined}>
        <Text style={styles.title}>Volunteer Task List</Text>
        <View style={styles.inputRow}>
          <TextInput
            style={styles.input}
            placeholder="Enter new task"
            value={taskText}
            onChangeText={setTaskText}
            onSubmitEditing={addTask}
          />
          <TouchableOpacity style={styles.addBtn} onPress={addTask}>
            <Text style={styles.addText}>Add</Text>
          </TouchableOpacity>
        </View>
        <FlatList
          data={tasks}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={styles.listContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        />
        <View style={styles.footer}>
          <Text style={styles.footerText}>
            Total: {tasks.length} | Done: {tasks.filter((t) => t.done).length}
          </Text>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { 
    flex: 1,
    backgroundColor: "white" 
  },
  container: { 
    flex: 1,
    padding: 20 
  },
  title: { 
    fontSize: 22,
    fontWeight: "bold", 
    marginBottom: 12 
  },
  inputRow: { 
    flexDirection: "row",
    gap: 8,
    marginBottom: 12
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "gray",
    backgroundColor: "white",
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 8,
  },
  addBtn: {
    paddingHorizontal: 16,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "green",
    borderRadius: 8,
  },
  addText: { color: "white"},
  itemRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "white",
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: "gray",
  },
  itemText: {
    flex: 1,
    fontSize: 16
  },
  itemTextDone: { textDecorationLine: "line-through", color: "gray" },
  deleteText: { fontSize: 18, color: "red" },
  footer: { marginTop: 6, alignItems: "center" },
  footerText: { color: "black" },
});