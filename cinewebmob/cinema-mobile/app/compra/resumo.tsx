import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, ActivityIndicator, Alert } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { api } from '../../src/services/api';
import { useAuth } from '../../src/hooks/useAuth';
import { CreditCard, CheckCircle } from 'lucide-react-native';

export default function ResumoPedido() {
  const params = useLocalSearchParams();
  const { user } = useAuth();
  const router = useRouter();
  
  const sessaoId = params.sessaoId as string;
  const ingressosStr = params.ingressos as string;
  const lancheIdsStr = params.lancheIds as string;
  
  const [loading, setLoading] = useState(false);
  const [processing, setProcessing] = useState(false);
  
  // Dados simulados para o resumo (na vida real buscaríamos os dados exatos do backend de novo para evitar adulteração)
  const [ingressos, setIngressos] = useState<any[]>([]);
  const [lancheIds, setLancheIds] = useState<string[]>([]);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    try {
      const parsedIngressos = ingressosStr ? JSON.parse(ingressosStr) : [];
      const parsedLanches = lancheIdsStr ? JSON.parse(lancheIdsStr) : [];
      
      setIngressos(parsedIngressos);
      setLancheIds(parsedLanches);
      
      // Cálculo temporário apenas visual
      const totalIngressos = parsedIngressos.reduce((acc: number, ing: any) => acc + ing.valorPago, 0);
      setTotal(totalIngressos); // Não temos o preço dos lanches aqui, o backend que calcula o total real
    } catch (e) {
      console.error(e);
      Alert.alert('Erro', 'Dados do pedido inválidos');
      router.back();
    }
  }, [ingressosStr, lancheIdsStr]);

  const handlePayment = async () => {
    if (!user) {
      Alert.alert('Sessão expirada', 'Faça login novamente.');
      router.push('/(auth)/login');
      return;
    }

    try {
      setProcessing(true);
      
      // 1. Criar Ingressos
      const ingressoIds = [];
      for (const ing of ingressos) {
        const res = await api.post('/ingresso', {
          tipo: ing.tipo,
          valorPago: ing.valorPago,
          sessaoId: sessaoId,
          assento: ing.assento
        });
        ingressoIds.push(res.data.id);
      }
      
      // 2. Criar Pedido Final
      const pedidoRes = await api.post('/pedido', {
        ingressoIds,
        lancheIds,
        userId: user.id
      });
      
      // Sucesso!
      router.replace({
        pathname: '/compra/comprovante',
        params: {
          pedidoId: pedidoRes.data.id,
          valorTotal: pedidoRes.data.valorTotal
        }
      });
      
    } catch (error: any) {
      console.error('Erro ao processar', error.response?.data);
      Alert.alert('Erro no Pagamento', error.response?.data?.message || 'Tente novamente');
      setProcessing(false);
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>Resumo da Compra</Text>
          <Text style={styles.subtitle}>Verifique os itens antes de pagar</Text>
        </View>

        <View style={styles.card}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Ingressos</Text>
          </View>
          {ingressos.map((ing, idx) => (
            <View key={idx} style={styles.itemRow}>
              <View>
                <Text style={styles.itemTitle}>Ingresso {ing.tipo}</Text>
                <Text style={styles.itemDesc}>Assento: {ing.assento}</Text>
              </View>
              <Text style={styles.itemPrice}>R$ {ing.valorPago.toFixed(2)}</Text>
            </View>
          ))}
        </View>

        {lancheIds.length > 0 && (
          <View style={styles.card}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Bomboniere</Text>
            </View>
            <View style={styles.itemRow}>
              <Text style={styles.itemTitle}>{lancheIds.length} item(ns) selecionado(s)</Text>
              <Text style={styles.itemDesc}>Calculado no final</Text>
            </View>
          </View>
        )}

        <View style={styles.paymentMethod}>
          <Text style={styles.sectionTitle}>Forma de Pagamento (Simulado)</Text>
          <View style={styles.paymentCard}>
            <CreditCard color="#fff" size={24} />
            <Text style={styles.paymentText}>Cartão de Crédito Final 4242</Text>
            <CheckCircle color="#4caf50" size={20} />
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <View style={styles.footerInfo}>
          <Text style={styles.footerLabel}>Total Parcial:</Text>
          <Text style={styles.footerValue}>R$ {total.toFixed(2)} + Lanches</Text>
        </View>
        <TouchableOpacity 
          style={styles.button} 
          onPress={handlePayment}
          disabled={processing}
        >
          {processing ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.buttonText}>Confirmar Pagamento</Text>
          )}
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
  content: {
    padding: 24,
    gap: 24,
  },
  header: {
    marginBottom: 8,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: '#888',
  },
  card: {
    backgroundColor: '#222',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#333',
    padding: 16,
    gap: 16,
  },
  sectionHeader: {
    borderBottomWidth: 1,
    borderBottomColor: '#333',
    paddingBottom: 12,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
  },
  itemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  itemTitle: {
    fontSize: 16,
    color: '#fff',
  },
  itemDesc: {
    fontSize: 12,
    color: '#aaa',
    marginTop: 2,
  },
  itemPrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
  },
  paymentMethod: {
    gap: 12,
  },
  paymentCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#222',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#333',
    gap: 12,
  },
  paymentText: {
    flex: 1,
    color: '#fff',
    fontSize: 14,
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
  footerInfo: {
    flex: 1,
  },
  footerLabel: {
    color: '#888',
    fontSize: 12,
    marginBottom: 4,
  },
  footerValue: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  button: {
    backgroundColor: '#e50914',
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 140,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
