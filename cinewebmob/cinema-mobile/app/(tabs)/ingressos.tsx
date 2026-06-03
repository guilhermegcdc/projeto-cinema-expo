import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useAuth } from '../../src/hooks/useAuth';
import { api } from '../../src/services/api';
import { Ticket, Calendar, Clock, MapPin } from 'lucide-react-native';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { useRouter } from 'expo-router';

export default function Ingressos() {
  const { user } = useAuth();
  const [pedidos, setPedidos] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    async function loadPedidos() {
      if (!user) {
        setLoading(false);
        return;
      }
      try {
        const response = await api.get(`/pedido/user/${user.id}`);
        setPedidos(response.data);
      } catch (error) {
        console.error('Erro ao buscar pedidos', error);
      } finally {
        setLoading(false);
      }
    }
    
    // Configura foco na tela para recarregar se o usuário comprar um novo
    loadPedidos();
  }, [user]);

  if (!user) {
    return (
      <View style={styles.authContainer}>
        <Ticket color="#666" size={64} style={styles.authIcon} />
        <Text style={styles.authTitle}>Faça login</Text>
        <Text style={styles.authSubtitle}>Para ver seus ingressos e histórico de compras, você precisa estar logado.</Text>
        <TouchableOpacity style={styles.loginButton} onPress={() => router.push('/(auth)/login')}>
          <Text style={styles.loginButtonText}>Fazer Login</Text>
        </TouchableOpacity>
      </View>
    );
  }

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
        data={pedidos}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        renderItem={({ item }) => {
          // Exibe o primeiro ingresso como referência
          const primeiroIngresso = item.ingressos?.[0];
          if (!primeiroIngresso) return null;
          
          const sessao = primeiroIngresso.sessao;
          const filme = sessao?.filme;
          const sala = sessao?.sala;
          const dataSessao = new Date(sessao?.data || item.dataHora);

          return (
            <View style={styles.ticketCard}>
              <View style={styles.ticketHeader}>
                <Text style={styles.movieTitle} numberOfLines={1}>{filme?.titulo || 'Filme'}</Text>
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>{item.ingressos.length} ingresso(s)</Text>
                </View>
              </View>
              
              <View style={styles.ticketBody}>
                <View style={styles.infoRow}>
                  <Calendar color="#888" size={16} />
                  <Text style={styles.infoText}>{format(dataSessao, "dd 'de' MMMM", { locale: ptBR })}</Text>
                </View>
                <View style={styles.infoRow}>
                  <Clock color="#888" size={16} />
                  <Text style={styles.infoText}>{format(dataSessao, "HH:mm")}</Text>
                </View>
                <View style={styles.infoRow}>
                  <MapPin color="#888" size={16} />
                  <Text style={styles.infoText}>{sala?.numero}</Text>
                </View>
                
                <View style={styles.seatsContainer}>
                  <Text style={styles.seatsTitle}>Assentos:</Text>
                  <View style={styles.seatsList}>
                    {item.ingressos.map((ing: any, idx: number) => (
                      <View key={idx} style={styles.seatBadge}>
                        <Text style={styles.seatText}>{ing.assento}</Text>
                      </View>
                    ))}
                  </View>
                </View>
              </View>
              
              <View style={styles.ticketFooter}>
                <Text style={styles.orderId}>Pedido: {item.id.substring(0, 8)}</Text>
                <Text style={styles.totalText}>Total: R$ {item.valorTotal.toFixed(2)}</Text>
              </View>
            </View>
          );
        }}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ticket color="#444" size={64} style={{ marginBottom: 16 }} />
            <Text style={styles.emptyText}>Você ainda não comprou nenhum ingresso.</Text>
            <TouchableOpacity style={styles.buyButton} onPress={() => router.push('/(tabs)/sessoes')}>
              <Text style={styles.buyButtonText}>Ver Programação</Text>
            </TouchableOpacity>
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
  authContainer: {
    flex: 1,
    backgroundColor: '#111',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  authIcon: {
    marginBottom: 24,
  },
  authTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
  },
  authSubtitle: {
    fontSize: 16,
    color: '#aaa',
    textAlign: 'center',
    marginBottom: 32,
    lineHeight: 24,
  },
  loginButton: {
    backgroundColor: '#e50914',
    paddingHorizontal: 32,
    paddingVertical: 14,
    borderRadius: 8,
  },
  loginButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  listContainer: {
    padding: 16,
    gap: 16,
  },
  ticketCard: {
    backgroundColor: '#222',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#333',
    overflow: 'hidden',
  },
  ticketHeader: {
    backgroundColor: '#e50914',
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  movieTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    flex: 1,
  },
  badge: {
    backgroundColor: 'rgba(0,0,0,0.3)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  badgeText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  ticketBody: {
    padding: 16,
    gap: 12,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  infoText: {
    color: '#ccc',
    fontSize: 15,
  },
  seatsContainer: {
    marginTop: 8,
  },
  seatsTitle: {
    color: '#888',
    fontSize: 14,
    marginBottom: 8,
  },
  seatsList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  seatBadge: {
    backgroundColor: '#333',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#444',
  },
  seatText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
  },
  ticketFooter: {
    backgroundColor: '#1a1a1a',
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: '#333',
  },
  orderId: {
    color: '#666',
    fontSize: 12,
  },
  totalText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
  },
  emptyContainer: {
    padding: 40,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 60,
  },
  emptyText: {
    color: '#888',
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 24,
  },
  buyButton: {
    borderColor: '#e50914',
    borderWidth: 1,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  buyButtonText: {
    color: '#e50914',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
