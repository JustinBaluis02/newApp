import React, { useState, useEffect, memo } from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  Text,
  StyleSheet,
  Switch
} from 'react-native';

const TaskForm = ({ onSubmit, initialTask = null, onCancel }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    if (initialTask) {
      setTitle(initialTask.title);
      setDescription(initialTask.description);
      setCompleted(initialTask.completed);
    }
  }, [initialTask]);

  const handleSubmit = () => {
    if (!title.trim()) return;
    
    onSubmit({
      id: initialTask?.id,
      title: title.trim(),
      description: description.trim(),
      completed
    });
    
    if (!initialTask) {
      setTitle('');
      setDescription('');
      setCompleted(false);
    }
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Task title"
        value={title}
        onChangeText={setTitle}
      />
      
      <TextInput
        style={[styles.input, styles.textArea]}
        placeholder="Task description"
        value={description}
        onChangeText={setDescription}
        multiline
        numberOfLines={3}
      />
      
      <View style={styles.switchContainer}>
        <Text>Completed</Text>
        <Switch
          value={completed}
          onValueChange={setCompleted}
        />
      </View>
      
      <View style={styles.buttonContainer}>
        <TouchableOpacity 
          style={[styles.button, styles.cancelButton]} 
          onPress={onCancel}
        >
          <Text style={styles.cancelButtonText}>Cancel</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.button, styles.submitButton]} 
          onPress={handleSubmit}
        >
          <Text style={styles.submitButtonText}>
            {initialTask ? 'Update' : 'Add'} Task
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#fff'
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    marginBottom: 15
  },
  textArea: {
    height: 80,
    textAlignVertical: 'top'
  },
  switchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  button: {
    flex: 1,
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginHorizontal: 5
  },
  submitButton: {
    backgroundColor: '#007AFF'
  },
  cancelButton: {
    backgroundColor: '#f0f0f0'
  },
  submitButtonText: {
    color: '#fff',
    fontWeight: '600'
  },
  cancelButtonText: {
    color: '#666',
    fontWeight: '600'
  }
});

export default memo(TaskForm);