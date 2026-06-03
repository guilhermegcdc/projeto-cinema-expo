import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, Image, TouchableOpacity, ActivityIndicator } from 'react-native';
import { Link } from 'expo-router';
import { api } from '../../src/services/api';

export default function Home() {
  const [filmes, setFilmes] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadFilmes() {
      try {
        const response = await api.get('/filme');
        // Pega apenas os 5 primeiros para os destaques
        setFilmes(response.data.slice(0, 5));
      } catch (error) {
        console.error('Erro ao buscar filmes', error);
      } finally {
        setLoading(false);
      }
    }
    loadFilmes();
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
      <Text style={styles.sectionTitle}>Destaques</Text>
      
      <FlatList
        data={filmes}
        keyExtractor={(item) => item.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.listContainer}
        renderItem={({ item }) => (
          <Link href={`/filme/${item.id}`} asChild>
            <TouchableOpacity style={styles.card}>
              <View style={styles.imagePlaceholder}>
                <Text style={styles.imagePlaceholderText}>{item.titulo.substring(0, 1)}</Text>
              </View>
              <Text style={styles.movieTitle} numberOfLines={1}>{item.titulo}</Text>
              <Text style={styles.movieGenre}>{item.genero?.nome}</Text>
            </TouchableOpacity>
          </Link>
        )}
      />

      <View style={styles.actionsContainer}>
        <Link href="/(tabs)/sessoes" asChild>
          <TouchableOpacity style={styles.primaryButton}>
            <Text style={styles.buttonText}>Comprar Ingressos</Text>
          </TouchableOpacity>
        </Link>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#111',
    paddingTop: 20,
  },
  loadingContainer: {
    flex: 1,
    backgroundColor: '#111',
    justifyContent: 'center',
    alignItems: 'center',
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginLeft: 20,
    marginBottom: 16,
  },
  listContainer: {
    paddingHorizontal: 16,
  },
  card: {
    width: 160,
    marginHorizontal: 8,
  },
  imagePlaceholder: {
    width: 160,
    height: 240,
    backgroundColor: '#333',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  imagePlaceholderText: {
    fontSize: 64,
    color: '#666',
    fontWeight: 'bold',
  },
  movieTitle: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  movieGenre: {
    color: '#888',
    fontSize: 14,
  },
  actionsContainer: {
    padding: 24,
    marginTop: 20,
  },
  primaryButton: {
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
