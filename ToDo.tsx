import React, { useState, useReducer } from 'react';
import { StatusBar } from 'expo-status-bar';
import { 
  StyleSheet, 
  Text, 
  View, 
  TextInput, 
  TouchableOpacity, 
  ScrollView,
  Button
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const initialState = { tasks: [] };

const reducer = (state: any, action: any) => {
  switch (action.type) {
    case 'add-new-task':
      return { tasks: [...state.tasks, { id: Date.now(), name: action.inputValue, isDone: false }] };
    case 'delete-task':
      return { tasks: state.tasks.filter((task: any) => task.id !== action.payload) };
    case 'toggle-task':
      return {
        tasks: state.tasks.map((task: any) =>
          task.id === action.payload ? { ...task, isDone: !task.isDone } : task
        ),
      };
    default:
      return state;
  }
};

export default function App() {
  const [state, dispatch] = useReducer(reducer, initialState);
  const [inputValue, setInputValue] = useState('');

  const handleAddTask = () => {
    if (inputValue.trim() === '') return;
    dispatch({ type: 'add-new-task', inputValue });
    setInputValue('');
  };

  const totalTasks = state.tasks.length;
  const doneTasks = state.tasks.filter((t: any) => t.isDone).length;

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      
      <Ionicons name="checkmark-done-circle-outline" size={80} color="white" style={{ marginBottom: 10 }} />
      
      <Text style={styles.counterText}>Concluídas: {doneTasks}/{totalTasks}</Text>

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.enter}
          value={inputValue}
          onChangeText={setInputValue}
          placeholder="Nova tarefa..."
          placeholderTextColor="#ccc"
        />
        <Button title="Adicionar" onPress={handleAddTask} />
      </View>

      <View style={styles.listContainer}>
        <ScrollView showsVerticalScrollIndicator={false}>
          {state.tasks.map((task: any) => (
            <View key={task.id} style={styles.taskItem}>
              
              <TouchableOpacity onPress={() => dispatch({ type: 'toggle-task', payload: task.id })}>
                <Ionicons 
                  name={task.isDone ? "checkbox" : "square-outline"} 
                  size={26} 
                  color={task.isDone ? "#00E676" : "white"} 
                />
              </TouchableOpacity>

              <Text style={[styles.taskText, task.isDone && styles.taskTextDone]}>
                {task.name}
              </Text>

              <TouchableOpacity onPress={() => dispatch({ type: 'delete-task', payload: task.id })}>
                <Ionicons name="trash-outline" size={24} color="#FF5555" />
              </TouchableOpacity>
            </View>
          ))}
        </ScrollView>
      </View>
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
  counterText: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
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
    flex: 1,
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
    marginLeft: 10,
  },
  taskTextDone: {
    textDecorationLine: 'line-through',
    color: 'rgba(255, 255, 255, 0.5)',
  }
});