import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ActivityIndicator, ScrollView, TouchableOpacity } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { api } from '../../src/services/api';
import { Clock, Tag } from 'lucide-react-native';

export default function FilmeDetails() {
  const { id } = useLocalSearchParams();
  const [filme, setFilme] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    async function loadFilme() {
      try {
        const response = await api.get(`/filme/${id}`);
        setFilme(response.data);
      } catch (error) {
        console.error('Erro ao carregar filme', error);
      } finally {
        setLoading(false);
      }
    }
    loadFilme();
  }, [id]);

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#e50914" />
      </View>
    );
  }

  if (!filme) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>Filme não encontrado.</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.posterPlaceholder}>
        <Text style={styles.posterText}>{filme.titulo.charAt(0)}</Text>
      </View>

      <Text style={styles.title}>{filme.titulo}</Text>

      <View style={styles.tagsContainer}>
        <View style={styles.ageBadge}>
          <Text style={styles.ageText}>{filme.classificacaoEtaria}</Text>
        </View>
        <View style={styles.tag}>
          <Clock color="#ccc" size={16} />
          <Text style={styles.tagText}>{filme.duracao} min</Text>
        </View>
        <View style={styles.tag}>
          <Tag color="#ccc" size={16} />
          <Text style={styles.tagText}>{filme.genero?.nome}</Text>
        </View>
      </View>

      <View style={styles.synopsisContainer}>
        <Text style={styles.sectionTitle}>Sinopse</Text>
        <Text style={styles.synopsis}>
          Este é um filme de {filme.genero?.nome} com {filme.duracao} minutos de duração.
          O sistema acadêmico não possui sinopse cadastrada no banco de dados, mas este espaço 
          é reservado para a descrição do filme.
        </Text>
      </View>

      <TouchableOpacity 
        style={styles.button} 
        onPress={() => router.push('/(tabs)/sessoes')}
      >
        <Text style={styles.buttonText}>Ver Sessões Disponíveis</Text>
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
  posterPlaceholder: {
    width: '100%',
    height: 300,
    backgroundColor: '#333',
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  posterText: {
    fontSize: 120,
    color: '#666',
    fontWeight: 'bold',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 16,
  },
  tagsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 32,
    flexWrap: 'wrap',
  },
  ageBadge: {
    backgroundColor: '#e50914',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  ageText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
  },
  tag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#222',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  tagText: {
    color: '#ccc',
    fontSize: 14,
  },
  synopsisContainer: {
    marginBottom: 40,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 12,
  },
  synopsis: {
    fontSize: 16,
    color: '#aaa',
    lineHeight: 24,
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
