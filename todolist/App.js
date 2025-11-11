import { StyleSheet, Text, View, TextInput, TouchableOpacity, Keyboard, TouchableWithoutFeedback } from 'react-native';
import React, { useState } from 'react';

export default function App() {

  const [tasks, setTasks] = useState([]);
  const [inputValue, setInputValue] = useState();

  const handleClick = () => {
    if (inputValue !== ''){
      setTasks(prev => [...prev, inputValue]);
      setInputValue('');
      Keyboard.dismiss();
    }
  }

  const handleDelete = (indexToDelete) => {
    setTasks(prev => prev.filter((_, index) => index !== indexToDelete));
  }

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <View style={styles.container}>
        <View style={styles.titleBox}>
          <Text style={styles.title}>
            📋 My Tasks
          </Text>
          <Text style={styles.subtitle}>
            {tasks.length} {tasks.length === 1 ? 'task' : 'tasks'}
          </Text>
        </View>

        <View style={styles.inputContainer}>
          <TextInput
            value={inputValue}
            onChangeText={setInputValue} 
            style={styles.inputField}
            placeholder="Add a new task..."
            placeholderTextColor="#999"
            returnKeyType="done"
            onSubmitEditing={handleClick}
          />
        </View>

        <TouchableOpacity 
          style={styles.addButton}
          onPress={handleClick}
          activeOpacity={0.8}
        >
          <Text style={styles.buttonText}>+ Add Task</Text>
        </TouchableOpacity>

        <View style={styles.tasksBox}>
          {tasks.map((thetask, index) => (
            <View key={index} style={styles.taskCard}>
              <View style={styles.checkmark}>
                <Text style={styles.checkmarkText}>✓</Text>
              </View>
              <Text style={styles.taskText}>{thetask}</Text>
              <TouchableOpacity 
                style={styles.deleteButton}
                onPress={() => handleDelete(index)}
                activeOpacity={0.7}
              >
                <Text style={styles.deleteIcon}>🗑️</Text>
              </TouchableOpacity>
            </View>
          ))}
          
          {tasks.length === 0 && (
            <View style={styles.emptyState}>
              <Text style={styles.emptyText}>📝</Text>
              <Text style={styles.emptySubtext}>No tasks yet. Add one above!</Text>
            </View>
          )}
        </View>
      </View>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f7fa',
    paddingHorizontal: 20,
    paddingVertical: 60
  },

  titleBox: {
    backgroundColor: '#4a5ded',
    padding: 25,
    width: '100%',
    borderRadius: 20,
    marginBottom: 25,
    shadowColor: '#4a5ded',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },

  title: {
    color: 'white',
    fontSize: 32,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 5,
  },

  subtitle: {
    color: 'rgba(255, 255, 255, 0.8)',
    fontSize: 14,
    textAlign: 'center',
    fontWeight: '500',
  },

  inputContainer: {
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },

  inputField: {
    padding: 15,
    height: 55,
    width: '100%',
    borderWidth: 2,
    borderColor: '#e0e4e9',
    borderRadius: 12,
    backgroundColor: 'white',
    fontSize: 16,
  },

  addButton: {
    backgroundColor: '#4a5ded',
    width: '100%',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 25,
    shadowColor: '#4a5ded',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 5,
  },

  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },

  tasksBox: {
    width: '100%',
    flex: 1,
  },

  taskCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    padding: 18,
    borderRadius: 12,
    marginBottom: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#4a5ded',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },

  checkmark: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#e8f5e9',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },

  checkmarkText: {
    color: '#4caf50',
    fontSize: 16,
    fontWeight: 'bold',
  },

  taskText: {
    fontSize: 16,
    color: '#2d3748',
    flex: 1,
    lineHeight: 22,
  },

  deleteButton: {
    padding: 8,
    marginLeft: 8,
  },

  deleteIcon: {
    fontSize: 20,
  },

  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 60,
  },

  emptyText: {
    fontSize: 60,
    marginBottom: 10,
  },

  emptySubtext: {
    fontSize: 16,
    color: '#999',
  },
});