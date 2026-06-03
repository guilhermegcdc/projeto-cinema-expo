import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { api } from '../../src/services/api';
import { Plus, Minus, Popcorn } from 'lucide-react-native';

export default function EscolherLanches() {
  const params = useLocalSearchParams();
  const [lanches, setLanches] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [cart, setCart] = useState<Record<string, number>>({});
  const router = useRouter();

  useEffect(() => {
    async function loadLanches() {
      try {
        const response = await api.get('/lanche-combo');
        setLanches(response.data);
      } catch (error) {
        console.error('Erro ao carregar lanches', error);
      } finally {
        setLoading(false);
      }
    }
    loadLanches();
  }, []);

  const updateQuantity = (id: string, delta: number) => {
    setCart(prev => {
      const current = prev[id] || 0;
      const next = Math.max(0, current + delta);
      
      const newCart = { ...prev };
      if (next === 0) {
        delete newCart[id];
      } else {
        newCart[id] = next;
      }
      return newCart;
    });
  };

  const handleContinue = () => {
    // Transforma o carrinho em um array de IDs repetidos conforme quantidade
    const lancheIds: string[] = [];
    Object.entries(cart).forEach(([id, qtd]) => {
      for (let i = 0; i < qtd; i++) {
        lancheIds.push(id);
      }
    });

    router.push({
      pathname: '/compra/resumo',
      params: { 
        ...params,
        lancheIds: JSON.stringify(lancheIds)
      }
    });
  };

  const totalItems = Object.values(cart).reduce((a, b) => a + b, 0);

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#e50914" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={lanches}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={styles.headerTitle}>Adicione lanches e combos (opcional)</Text>
            <Text style={styles.headerSubtitle}>Deixe sua sessão mais saborosa.</Text>
          </View>
        }
        renderItem={({ item }) => {
          const quantity = cart[item.id] || 0;
          return (
            <View style={styles.card}>
              <View style={styles.imagePlaceholder}>
                <Popcorn color="#666" size={32} />
              </View>
              <View style={styles.info}>
                <Text style={styles.title}>{item.nome}</Text>
                <Text style={styles.description} numberOfLines={2}>{item.descricao}</Text>
                <Text style={styles.price}>R$ {item.preco.toFixed(2)}</Text>
              </View>
              
              <View style={styles.controls}>
                <TouchableOpacity 
                  style={[styles.controlBtn, quantity === 0 && styles.controlBtnDisabled]} 
                  onPress={() => updateQuantity(item.id, -1)}
                  disabled={quantity === 0}
                >
                  <Minus color={quantity === 0 ? "#555" : "#fff"} size={16} />
                </TouchableOpacity>
                <Text style={styles.quantity}>{quantity}</Text>
                <TouchableOpacity 
                  style={styles.controlBtn} 
                  onPress={() => updateQuantity(item.id, 1)}
                >
                  <Plus color="#fff" size={16} />
                </TouchableOpacity>
              </View>
            </View>
          );
        }}
      />

      <View style={styles.footer}>
        <TouchableOpacity style={styles.skipButton} onPress={handleContinue}>
          <Text style={styles.skipButtonText}>{totalItems > 0 ? 'Pular' : 'Não quero nada'}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={handleContinue}>
          <Text style={styles.buttonText}>Avançar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#111',
  },
  loadingContainer: {
    flex: 1,
    backgroundColor: '#111',
    justifyContent: 'center',
    alignItems: 'center',
  },
  listContainer: {
    padding: 16,
    gap: 16,
    paddingBottom: 40,
  },
  header: {
    marginBottom: 16,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#888',
  },
  card: {
    flexDirection: 'row',
    backgroundColor: '#222',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#333',
    padding: 12,
    alignItems: 'center',
  },
  imagePlaceholder: {
    width: 64,
    height: 64,
    backgroundColor: '#333',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  info: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  description: {
    fontSize: 12,
    color: '#888',
    marginBottom: 8,
  },
  price: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#4caf50',
  },
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1a1a1a',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#333',
  },
  controlBtn: {
    width: 32,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
  },
  controlBtnDisabled: {
    opacity: 0.5,
  },
  quantity: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    width: 24,
    textAlign: 'center',
  },
  footer: {
    backgroundColor: '#1a1a1a',
    padding: 24,
    borderTopWidth: 1,
    borderTopColor: '#333',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 16,
  },
  skipButton: {
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  skipButtonText: {
    color: '#888',
    fontSize: 14,
    fontWeight: 'bold',
  },
  button: {
    flex: 1,
    backgroundColor: '#e50914',
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
