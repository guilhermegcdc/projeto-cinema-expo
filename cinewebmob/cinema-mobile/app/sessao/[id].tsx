import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ActivityIndicator, TouchableOpacity, ScrollView } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { api } from '../../src/services/api';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { useAuth } from '../../src/hooks/useAuth';

export default function SessaoDetails() {
  const { id } = useLocalSearchParams();
  const [sessao, setSessao] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const { user } = useAuth();

  useEffect(() => {
    async function loadSessao() {
      try {
        const response = await api.get(`/sessao/${id}`);
        setSessao(response.data);
      } catch (error) {
        console.error('Erro ao carregar sessão', error);
      } finally {
        setLoading(false);
      }
    }
    loadSessao();
  }, [id]);

  const handleContinue = () => {
    if (!user) {
      router.push('/(auth)/login');
      return;
    }
    router.push({
      pathname: '/compra/assentos',
      params: { 
        sessaoId: sessao.id,
        salaCapacidade: sessao.sala.capacidade,
        valorIngresso: sessao.valorIngresso
      }
    });
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#e50914" />
      </View>
    );
  }

  if (!sessao) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>Sessão não encontrada.</Text>
      </View>
    );
  }

  const data = new Date(sessao.data);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.card}>
        <Text style={styles.movieTitle}>{sessao.filme?.titulo}</Text>
        
        <View style={styles.infoRow}>
          <Text style={styles.label}>Data:</Text>
          <Text style={styles.value}>{format(data, "dd 'de' MMMM 'de' yyyy", { locale: ptBR })}</Text>
        </View>
        
        <View style={styles.infoRow}>
          <Text style={styles.label}>Horário:</Text>
          <Text style={styles.value}>{format(data, "HH:mm")}</Text>
        </View>
        
        <View style={styles.infoRow}>
          <Text style={styles.label}>Sala:</Text>
          <Text style={styles.value}>{sessao.sala?.numero} (Capacidade: {sessao.sala?.capacidade})</Text>
        </View>
        
        <View style={styles.infoRow}>
          <Text style={styles.label}>Valor:</Text>
          <Text style={styles.price}>R$ {sessao.valorIngresso.toFixed(2)}</Text>
        </View>
      </View>

      <TouchableOpacity style={styles.button} onPress={handleContinue}>
        <Text style={styles.buttonText}>Continuar e Escolher Assentos</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#111',
  },
  content: {
    padding: 24,
  },
  loadingContainer: {
    flex: 1,
    backgroundColor: '#111',
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    color: '#fff',
    fontSize: 18,
    textAlign: 'center',
    marginTop: 40,
  },
  card: {
    backgroundColor: '#222',
    padding: 24,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#333',
    marginBottom: 32,
  },
  movieTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#e50914',
    marginBottom: 24,
    textAlign: 'center',
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#333',
  },
  label: {
    color: '#888',
    fontSize: 16,
  },
  value: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '500',
  },
  price: {
    color: '#4caf50',
    fontSize: 18,
    fontWeight: 'bold',
  },
  button: {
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
