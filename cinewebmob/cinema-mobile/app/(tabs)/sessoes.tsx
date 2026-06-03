import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, ActivityIndicator } from 'react-native';
import { Link } from 'expo-router';
import { api } from '../../src/services/api';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

export default function Sessoes() {
  const [sessoes, setSessoes] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadSessoes() {
      try {
        const response = await api.get('/sessao');
        setSessoes(response.data);
      } catch (error) {
        console.error('Erro ao buscar sessões', error);
      } finally {
        setLoading(false);
      }
    }
    loadSessoes();
  }, []);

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
        data={sessoes}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        renderItem={({ item }) => {
          const dataSessao = new Date(item.data);
          return (
            <Link href={`/sessao/${item.id}`} asChild>
              <TouchableOpacity style={styles.card}>
                <View style={styles.dateContainer}>
                  <Text style={styles.day}>{format(dataSessao, 'dd', { locale: ptBR })}</Text>
                  <Text style={styles.month}>{format(dataSessao, 'MMM', { locale: ptBR }).toUpperCase()}</Text>
                  <Text style={styles.time}>{format(dataSessao, 'HH:mm')}</Text>
                </View>
                <View style={styles.infoContainer}>
                  <Text style={styles.movieTitle}>{item.filme?.titulo}</Text>
                  <View style={styles.detailsRow}>
                    <Text style={styles.detailText}>{item.sala?.numero}</Text>
                    <Text style={styles.dot}>•</Text>
                    <Text style={styles.detailText}>R$ {item.valorIngresso.toFixed(2)}</Text>
                  </View>
                </View>
              </TouchableOpacity>
            </Link>
          );
        }}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>Nenhuma sessão disponível no momento.</Text>
          </View>
        }
      />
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
  },
  card: {
    flexDirection: 'row',
    backgroundColor: '#222',
    borderRadius: 12,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#333',
  },
  dateContainer: {
    backgroundColor: '#e50914',
    padding: 16,
    alignItems: 'center',
    justifyContent: 'center',
    width: 80,
  },
  day: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  month: {
    fontSize: 14,
    color: '#fff',
    fontWeight: '500',
  },
  time: {
    marginTop: 8,
    fontSize: 16,
    color: '#fff',
    fontWeight: 'bold',
  },
  infoContainer: {
    flex: 1,
    padding: 16,
    justifyContent: 'center',
  },
  movieTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
  },
  detailsRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  detailText: {
    fontSize: 14,
    color: '#aaa',
  },
  dot: {
    fontSize: 14,
    color: '#555',
    marginHorizontal: 8,
  },
  emptyContainer: {
    padding: 40,
    alignItems: 'center',
  },
  emptyText: {
    color: '#888',
    fontSize: 16,
    textAlign: 'center',
  },
});
