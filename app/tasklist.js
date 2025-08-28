import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, ActivityIndicator, Alert } from 'react-native';
import { fetchTasks,deleteTask } from '../api/apis';
import { useRouter } from 'expo-router';
import TaskDetailDialog from '../src/components/TaskDetailDialog';

export default function TaskListScreen() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const router = useRouter();

  const loadTasks = async () => {
    setLoading(true);
    try {
      const data = await fetchTasks();
      setTasks(data);
    } catch (error) {
        console.log(error);
      Alert.alert('Error', error.message || 'Failed to load tasks');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const handleTaskPress = (task) => {
    setSelectedTask(task);
    console.log(task);
    setModalVisible(true);
  };

const handleEdit = () => {
  setModalVisible(false);
  if (selectedTask) {
    router.push({
      pathname: '/addedittask',
      params: {
        task: JSON.stringify(selectedTask) // stringified for safe navigation
      }
    });
  }
};
   const handleComplete = async () => {
    if (!selectedTask) return;
    setLoading(true);
    try {
      await deleteTask(selectedTask._id);
      Alert.alert('Success', 'Task marked as completed and deleted.');
      setModalVisible(false);
      loadTasks(); // Refresh list after deletion
    } catch (error) {
      Alert.alert('Error', error.message || 'Failed to delete task');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Your Tasks</Text>

      {loading ? (
        <ActivityIndicator size="large" color="#4A90E2" />
      ) : (
        <FlatList
          data={tasks}
          keyExtractor={(item) => item._id}
          renderItem={({ item }) => (
            <TouchableOpacity style={styles.taskItem} onPress={() => handleTaskPress(item)}>
              <Text style={styles.taskTitle}>{item.title}</Text>
              <Text style={styles.taskStatus}>{item.completed ? 'Completed' : 'Pending'}</Text>
            </TouchableOpacity>
          )}
          contentContainerStyle={tasks.length === 0 && styles.emptyContainer}
          ListEmptyComponent={<Text style={styles.emptyText}>No tasks found</Text>}
        />
      )}
      <TouchableOpacity style={styles.addButton} onPress={() => router.push('/addedittask')}>
        <Text style={styles.addButtonText}>+ Add Task</Text>
      </TouchableOpacity>

      <TaskDetailDialog
        visible={modalVisible}
        task={selectedTask}
        onClose={() => setModalVisible(false)}
        onEdit={handleEdit}
        onComplete={handleComplete}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#f2f2f2' },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 16, color: '#333' },
  taskItem: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 10,
    marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  taskTitle: { fontSize: 18, color: '#333' },
  taskStatus: { fontSize: 14, color: '#666' },
  emptyContainer: { flexGrow: 1, justifyContent: 'center', alignItems: 'center' },
  emptyText: { fontSize: 16, color: '#999' },
  addButton: {
    backgroundColor: '#4A90E2',
    padding: 15,
    borderRadius: 30,
    alignItems: 'center',
    marginTop: 10,
  },
  addButtonText: { color: '#fff', fontSize: 18, fontWeight: '600' },
});
