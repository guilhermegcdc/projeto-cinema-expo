import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { CheckCircle, Download, Home } from 'lucide-react-native';

export default function Comprovante() {
  const { pedidoId, valorTotal } = useLocalSearchParams();
  const router = useRouter();

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <View style={styles.iconContainer}>
          <CheckCircle color="#4caf50" size={80} />
        </View>
        
        <Text style={styles.title}>Compra Aprovada!</Text>
        <Text style={styles.subtitle}>Seus ingressos já estão disponíveis.</Text>

        <View style={styles.divider} />

        <View style={styles.infoRow}>
          <Text style={styles.label}>Nº do Pedido</Text>
          <Text style={styles.value}>{pedidoId}</Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.label}>Valor Total</Text>
          <Text style={styles.valueTotal}>R$ {Number(valorTotal).toFixed(2)}</Text>
        </View>

        <View style={styles.divider} />

        <Text style={styles.instructions}>
          Apresente este comprovante ou acesse a aba "Meus Ingressos" para entrar na sessão.
        </Text>
      </View>

      <View style={styles.actions}>
        <TouchableOpacity style={styles.secondaryButton} onPress={() => {}}>
          <Download color="#fff" size={20} style={{ marginRight: 8 }} />
          <Text style={styles.secondaryButtonText}>Salvar PDF</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.primaryButton} 
          onPress={() => router.replace('/(tabs)/ingressos')}
        >
          <Home color="#fff" size={20} style={{ marginRight: 8 }} />
          <Text style={styles.primaryButtonText}>Ver Meus Ingressos</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#111',
    padding: 24,
    justifyContent: 'center',
  },
  card: {
    backgroundColor: '#222',
    borderRadius: 16,
    padding: 32,
    borderWidth: 1,
    borderColor: '#333',
    alignItems: 'center',
  },
  iconContainer: {
    marginBottom: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#aaa',
    marginBottom: 24,
    textAlign: 'center',
  },
  divider: {
    width: '100%',
    height: 1,
    backgroundColor: '#333',
    marginVertical: 24,
  },
  infoRow: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  label: {
    color: '#888',
    fontSize: 16,
  },
  value: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  valueTotal: {
    color: '#4caf50',
    fontSize: 20,
    fontWeight: 'bold',
  },
  instructions: {
    color: '#888',
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
  },
  actions: {
    marginTop: 40,
    gap: 16,
  },
  primaryButton: {
    backgroundColor: '#e50914',
    flexDirection: 'row',
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  secondaryButton: {
    backgroundColor: '#333',
    flexDirection: 'row',
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondaryButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
