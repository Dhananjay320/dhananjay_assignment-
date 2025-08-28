import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ActivityIndicator, Alert } from 'react-native';
import { addTask, updateTask } from '../api/apis';
import { useRouter, useLocalSearchParams } from 'expo-router';

export default function AddEditTaskScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [dateTime, setDateTime] = useState('');
  const [deadline, setDeadline] = useState('');
  const [priority, setPriority] = useState('Medium'); // Default value
  const [loading, setLoading] = useState(false);

  // Pre-populate if editing
  useEffect(() => {
    if (params.task) {
      const taskObj = JSON.parse(params.task);
      setTitle(taskObj.title || '');
      setDescription(taskObj.description || '');
      setDateTime(taskObj.dateTime || '');
      setDeadline(taskObj.deadline || '');
      setPriority(taskObj.priority || 'Medium');
    }
  }, [params.task]);

  const handleSave = async () => {
    if (!title.trim()) {
      Alert.alert('Validation', 'Please enter a task title');
      return;
    }
    const taskData = { title, description, dateTime, deadline, priority };
    setLoading(true);
    try {
      if (params.task) {
        const taskObj = JSON.parse(params.task);
        await updateTask(taskObj._id, taskData);
        Alert.alert('Success', 'Task updated successfully');
      } else {
        await addTask(taskData);
        Alert.alert('Success', 'Task added successfully');
      }
      router.push('/tasklist');
    } catch (error) {
      Alert.alert('Error', error.message || 'Failed to save task');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{params.task ? 'Edit Task' : 'Add Task'}</Text>
      <TextInput
        style={styles.input}
        placeholder="Task Title"
        value={title}
        onChangeText={setTitle}
      />
      <TextInput
        style={styles.input}
        placeholder="Description"
        value={description}
        onChangeText={setDescription}
      />
      <TextInput
        style={styles.input}
        placeholder="Deadline (e.g. 2025-08-28T17:00)"
        value={deadline}
        onChangeText={setDeadline}
      />
      <TextInput
        style={styles.input}
        placeholder="Priority (Low, Medium, High)"
        value={priority}
        onChangeText={setPriority}
      />
      <TouchableOpacity style={styles.button} onPress={handleSave} disabled={loading}>
        {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>Save</Text>}
      </TouchableOpacity>
      <TouchableOpacity style={[styles.button, styles.cancelButton]} onPress={() => router.back()}>
        <Text style={styles.buttonText}>Cancel</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f2f2f2', padding: 16 },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 20, color: '#333' },
  input: {
    backgroundColor: '#fff',
    padding: 14,
    borderRadius: 10,
    fontSize: 18,
    marginBottom: 12,
    borderColor: '#ddd',
    borderWidth: 1,
  },
  button: {
    backgroundColor: '#4A90E2',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 10,
  },
  cancelButton: {
    backgroundColor: '#999',
  },
  buttonText: { color: '#fff', fontSize: 18, fontWeight: '600' },
});
