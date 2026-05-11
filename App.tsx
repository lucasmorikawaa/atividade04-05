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

const catalogReducer = (state: any, action: any) => {
  switch (action.type) {
    case 'add-product':
      return {
        ...state,
        products: [...state.products, action.payload]
      };
    case 'toggle-favorite':
      const isFav = state.favorites.some((item: any) => item.id === action.payload.id);
      return {
        ...state,
        favorites: isFav 
          ? state.favorites.filter((item: any) => item.id !== action.payload.id)
          : [...state.favorites, action.payload]
      };
    default:
      return state;
  }
};

const initialData = {
  products: [
    { id: 1, name: 'Tênis Esportivo', price: 299.90 },
  ],
  favorites: []
};

export default function App() {
  const [state, dispatch] = useReducer(catalogReducer, initialData);
  const [filter, setFilter] = useState('');
  const [newName, setNewName] = useState('');
  const [newPrice, setNewPrice] = useState('');

  const handleAddProduct = () => {
    if (!newName || !newPrice) return;
    
    const newProduct = {
      id: Date.now(),
      name: newName,
      price: parseFloat(newPrice)
    };

    dispatch({ type: 'add-product', payload: newProduct });
    setNewName('');
    setNewPrice('');
  };

  const filteredProducts = state.products.filter((p: any) => 
    p.name.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      
      <Text style={styles.title}>Cadastro de Produtos</Text>

      <View style={styles.addForm}>
        <TextInput
          style={styles.input}
          placeholder="Nome do produto"
          placeholderTextColor="#888"
          value={newName}
          onChangeText={setNewName}
        />
        <TextInput
          style={styles.input}
          placeholder="Preço"
          placeholderTextColor="#888"
          keyboardType="numeric"
          value={newPrice}
          onChangeText={setNewPrice}
        />
        <Button title="Cadastrar Produto" onPress={handleAddProduct} color="#007AFF" />
      </View>

      <View style={styles.divider} />

      <Text style={styles.sectionTitle}>Catálogo</Text>
      <TextInput
        style={styles.filterInput}
        placeholder="Pesquisar produtos"
        placeholderTextColor="#888"
        value={filter}
        onChangeText={setFilter}
      />

      <ScrollView style={styles.list} showsVerticalScrollIndicator={false}>
        {filteredProducts.map((product: any) => {
          const isFavorite = state.favorites.some((f: any) => f.id === product.id);
          return (
            <View key={product.id} style={styles.productCard}>
              <View style={styles.infoContainer}>
                <Text style={styles.productName}>{product.name}</Text>
                <Text style={styles.productPrice}>R$ {product.price.toFixed(2)}</Text>
              </View>

              <TouchableOpacity onPress={() => dispatch({ type: 'toggle-favorite', payload: product })}>
                <Ionicons 
                  name={isFavorite ? "heart" : "heart-outline"} 
                  size={24} 
                  color={isFavorite ? "#FF3B30" : "#8E8E93"} 
                />
              </TouchableOpacity>
            </View>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingTop: 60,
    paddingHorizontal: 20,
  },
  title: {
    color: '#1C1C1E',
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  sectionTitle: {
    color: '#1C1C1E',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  addForm: {
    width: '100%',
    marginBottom: 20,
  },
  input: {
    backgroundColor: '#F2F2F7',
    borderWidth: 1,
    borderColor: '#E5E5EA',
    borderRadius: 8,
    color: '#1C1C1E',
    paddingHorizontal: 12,
    height: 45,
    marginBottom: 10,
  },
  filterInput: {
    width: '100%',
    backgroundColor: '#F2F2F7',
    borderWidth: 1,
    borderColor: '#E5E5EA',
    borderRadius: 8,
    color: '#1C1C1E',
    paddingHorizontal: 12,
    height: 45,
    marginBottom: 15,
  },
  divider: {
    width: '100%',
    height: 1,
    backgroundColor: '#E5E5EA',
    marginVertical: 20,
    marginBottom: 20,
  },
  list: {
    flex: 1,
  },
  productCard: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E5EA',
    borderRadius: 8,
    padding: 15,
    marginBottom: 10,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  infoContainer: {
    flex: 1,
  },
  productName: {
    color: '#1C1C1E',
    fontSize: 16,
    fontWeight: '600',
  },
  productPrice: {
    color: '#34C759',
    fontSize: 14,
    marginTop: 4,
    fontWeight: '500',
  },
});