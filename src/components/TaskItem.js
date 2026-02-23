import React, { memo } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTasks } from '../hooks/useTasks';

const TaskItem = ({ task, onPress }) => {
  const { deleteTask, updateTask } = useTasks();

  const handleDelete = () => {
    Alert.alert(
      'Delete Task',
      'Are you sure you want to delete this task?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', onPress: () => deleteTask(task.id), style: 'destructive' }
      ]
    );
  };

  const handleToggleComplete = () => {
    updateTask({
      ...task,
      completed: !task.completed
    });
  };

  return (
    <TouchableOpacity 
      style={styles.container}
      onPress={() => onPress(task)}
    >
      <TouchableOpacity onPress={handleToggleComplete} style={styles.checkbox}>
        <Ionicons 
          name={task.completed ? 'checkmark-circle' : 'ellipse-outline'} 
          size={24} 
          color={task.completed ? '#4CAF50' : '#999'} 
        />
      </TouchableOpacity>
      
      <View style={styles.content}>
        <Text style={[styles.title, task.completed && styles.completedText]}>
          {task.title}
        </Text>
        <Text style={styles.description} numberOfLines={1}>
          {task.description}
        </Text>
      </View>
      
      <TouchableOpacity onPress={handleDelete} style={styles.deleteButton}>
        <Ionicons name="trash-outline" size={24} color="#FF3B30" />
      </TouchableOpacity>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0'
  },
  checkbox: {
    marginRight: 15
  },
  content: {
    flex: 1
  },
  title: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 4
  },
  description: {
    fontSize: 14,
    color: '#666'
  },
  completedText: {
    textDecorationLine: 'line-through',
    color: '#999'
  },
  deleteButton: {
    padding: 5
  }
});

export default memo(TaskItem);