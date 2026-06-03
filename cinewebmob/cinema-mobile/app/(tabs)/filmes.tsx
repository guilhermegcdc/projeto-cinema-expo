import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, ActivityIndicator } from 'react-native';
import { Link } from 'expo-router';
import { api } from '../../src/services/api';
import { Film } from 'lucide-react-native';

export default function Filmes() {
  const [filmes, setFilmes] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadFilmes() {
      try {
        const response = await api.get('/filme');
        setFilmes(response.data);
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
      <FlatList
        data={filmes}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        renderItem={({ item }) => (
          <Link href={`/filme/${item.id}`} asChild>
            <TouchableOpacity style={styles.card}>
              <View style={styles.imagePlaceholder}>
                <Film color="#666" size={48} />
              </View>
              <View style={styles.info}>
                <Text style={styles.title}>{item.titulo}</Text>
                <Text style={styles.details}>
                  {item.genero?.nome} • {item.duracao} min
                </Text>
                <View style={styles.ageBadge}>
                  <Text style={styles.ageText}>{item.classificacaoEtaria}</Text>
                </View>
              </View>
            </TouchableOpacity>
          </Link>
        )}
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
  },
  imagePlaceholder: {
    width: 100,
    height: 140,
    backgroundColor: '#333',
    justifyContent: 'center',
    alignItems: 'center',
  },
  info: {
    flex: 1,
    padding: 16,
    justifyContent: 'center',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
  },
  details: {
    fontSize: 14,
    color: '#888',
    marginBottom: 12,
  },
  ageBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#e50914',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  ageText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
});
