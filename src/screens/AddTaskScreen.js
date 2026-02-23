import React from 'react';
import {
  View,
  StyleSheet,
  Alert
} from 'react-native';
import { useTasks } from '../hooks/useTasks';
import TaskForm from '../components/TaskForm';

const AddTaskScreen = ({ navigation }) => {
  const { addTask } = useTasks();

  const handleSubmit = (task) => {
    addTask(task);
    Alert.alert(
      'Success',
      'Task added successfully!',
      [
        {
          text: 'OK',
          onPress: () => navigation.navigate('HomeTab')
        }
      ]
    );
  };

  const handleCancel = () => {
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <TaskForm 
        onSubmit={handleSubmit}
        onCancel={handleCancel}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff'
  }
});

export default AddTaskScreen;