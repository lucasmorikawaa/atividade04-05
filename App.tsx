import React, { useState, useReducer } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TextInput, Button, FlatList, TouchableOpacity } from 'react-native';

const listener = (state: any, action: any) => {
  switch (action.type) {
    case 'add-new-task':
      return {
        tasks: [...state.tasks, { id: Date.now(), name: action.inputValue, isDone: false }]
      };
    case 'delete-task':
      return {
        tasks: state.tasks.filter((task: any) => task.id !== action.payload)
      };
    default:
      return state;
  }
};

export default function App() {
  const [state, dispatch] = useReducer(listener, { tasks: [] });
  const [inputValue, setInputValue] = useState('');

  const handleAddTask = () => {
    if (inputValue.trim() === '') return; 
    dispatch({ type: 'add-new-task', inputValue });
    setInputValue('');
  };

  const handleDeleteTask = (id: number) => {
    dispatch({ type: 'delete-task', payload: id });
  };

  return (
    <View style={styles.container}>
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.enter}
          value={inputValue}
          onChangeText={(text) => setInputValue(text)}
        />
        <Button title="Adicionar" onPress={handleAddTask} />
      </View>

      <View style={styles.listContainer}>
        {state.tasks.map((task: any) => (
          <View key={task.id} style={styles.taskItem}>
            <Text style={styles.taskText}>{task.name}</Text>
            <TouchableOpacity 
              style={styles.deleteButton} 
              onPress={() => handleDeleteTask(task.id)}
            >
              <Text style={{ color: 'white', fontWeight: 'bold' }}>Remover</Text>
            </TouchableOpacity>
          </View>
        ))}
      </View>

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#4939BA',
    alignItems: 'center',
    paddingTop: 80,
  },
  inputContainer: {
    flexDirection: 'row',
    width: '90%',
    justifyContent: 'center',
    marginBottom: 20,
  },
  enter: {
    borderColor: "#fff",
    borderWidth: 1,
    backgroundColor: '#5450D6',
    flex: 1,
    paddingHorizontal: 10,
    color: 'white',
    marginRight: 10,
  },
  listContainer: {
    width: '90%',
  },
  taskItem: {
    flexDirection: 'row',
    backgroundColor: '#5450D6',
    marginBottom: 10,
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 15,
    borderRadius: 5,
    borderWidth: 1,
    borderColor: '#fff',
  },
  taskText: {
    color: 'white',
    flex: 1,
  },
  deleteButton: {
    backgroundColor: '#FF5555',
    padding: 8,
    borderRadius: 5,
    marginLeft: 10,
  }
});