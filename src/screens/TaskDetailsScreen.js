import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert
} from 'react-native';
import { useTasks } from '../hooks/useTasks';
import TaskForm from '../components/TaskForm';

const TaskDetailsScreen = ({ route, navigation }) => {
  const { task } = route.params;
  const { updateTask, deleteTask } = useTasks();
  const [isEditing, setIsEditing] = useState(false);

  const handleUpdate = (updatedTask) => {
    updateTask(updatedTask);
    setIsEditing(false);
    Alert.alert('Success', 'Task updated successfully!');
  };

  const handleDelete = () => {
    Alert.alert(
      'Delete Task',
      'Are you sure you want to delete this task?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          onPress: () => {
            deleteTask(task.id);
            navigation.goBack();
          },
          style: 'destructive'
        }
      ]
    );
  };

  if (isEditing) {
    return (
      <View style={styles.container}>
        <TaskForm
          initialTask={task}
          onSubmit={handleUpdate}
          onCancel={() => setIsEditing(false)}
        />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>{task.title}</Text>
        <Text style={styles.description}>{task.description}</Text>
        <View style={styles.statusContainer}>
          <Text style={styles.statusLabel}>Status:</Text>
          <Text style={[
            styles.statusValue,
            task.completed ? styles.completed : styles.pending
          ]}>
            {task.completed ? 'Completed' : 'Pending'}
          </Text>
        </View>
      </View>

      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={[styles.button, styles.editButton]}
          onPress={() => setIsEditing(true)}
        >
          <Text style={styles.editButtonText}>Edit Task</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, styles.deleteButton]}
          onPress={handleDelete}
        >
          <Text style={styles.deleteButtonText}>Delete Task</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff'
  },
  content: {
    padding: 20
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 15
  },
  description: {
    fontSize: 16,
    color: '#666',
    lineHeight: 24,
    marginBottom: 20
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    backgroundColor: '#f8f8f8',
    borderRadius: 8
  },
  statusLabel: {
    fontSize: 16,
    fontWeight: '600',
    marginRight: 10
  },
  statusValue: {
    fontSize: 16,
    fontWeight: '500'
  },
  completed: {
    color: '#4CAF50'
  },
  pending: {
    color: '#FF9800'
  },
  buttonContainer: {
    padding: 20,
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0'
  },
  button: {
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginVertical: 5
  },
  editButton: {
    backgroundColor: '#007AFF'
  },
  deleteButton: {
    backgroundColor: '#f0f0f0'
  },
  editButtonText: {
    color: '#fff',
    fontWeight: '600'
  },
  deleteButtonText: {
    color: '#FF3B30',
    fontWeight: '600'
  }
});

export default TaskDetailsScreen;