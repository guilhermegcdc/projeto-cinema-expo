import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, ActivityIndicator, Alert } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { api } from '../../src/services/api';

export default function EscolherAssentos() {
  const { sessaoId, salaCapacidade, valorIngresso } = useLocalSearchParams();
  const [occupiedSeats, setOccupiedSeats] = useState<string[]>([]);
  const [selectedSeats, setSelectedSeats] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    async function loadOccupiedSeats() {
      try {
        const response = await api.get(`/sessao/${sessaoId}/assentos`);
        setOccupiedSeats(response.data);
      } catch (error) {
        console.error('Erro ao carregar assentos', error);
      } finally {
        setLoading(false);
      }
    }
    loadOccupiedSeats();
  }, [sessaoId]);

  // Gera o grid de assentos (simplificado baseado na capacidade da sala)
  // Assumindo 10 cadeiras por fileira
  const capacity = Number(salaCapacidade) || 50;
  const rows = Math.ceil(capacity / 10);
  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  
  const toggleSeat = (seatId: string) => {
    if (occupiedSeats.includes(seatId)) return;
    
    if (selectedSeats.includes(seatId)) {
      setSelectedSeats(selectedSeats.filter(s => s !== seatId));
    } else {
      // Limite de 4 ingressos por compra
      if (selectedSeats.length >= 4) {
        Alert.alert('Aviso', 'Você pode selecionar no máximo 4 assentos por compra.');
        return;
      }
      setSelectedSeats([...selectedSeats, seatId]);
    }
  };

  const handleContinue = () => {
    if (selectedSeats.length === 0) {
      Alert.alert('Aviso', 'Selecione pelo menos um assento para continuar.');
      return;
    }
    
    // Convertendo para array de objetos com tipo (Inteira/Meia)
    const ingressosArr = selectedSeats.map(assento => ({
      assento,
      tipo: 'Inteira', // Padrão, em um app real teria uma tela para escolher
      valorPago: Number(valorIngresso)
    }));

    router.push({
      pathname: '/compra/lanches',
      params: { 
        sessaoId,
        ingressos: JSON.stringify(ingressosArr)
      }
    });
  };

  const renderGrid = () => {
    let grid = [];
    let seatCount = 0;

    for (let r = 0; r < rows; r++) {
      let rowSeats = [];
      const rowLetter = alphabet[r];
      
      for (let c = 1; c <= 10; c++) {
        seatCount++;
        if (seatCount > capacity) break;
        
        const seatId = `${rowLetter}${c}`;
        const isOccupied = occupiedSeats.includes(seatId);
        const isSelected = selectedSeats.includes(seatId);
        
        rowSeats.push(
          <TouchableOpacity
            key={seatId}
            style={[
              styles.seat,
              isOccupied ? styles.seatOccupied : isSelected ? styles.seatSelected : styles.seatAvailable
            ]}
            onPress={() => toggleSeat(seatId)}
            disabled={isOccupied}
          >
            <Text style={[
              styles.seatText,
              (isOccupied || isSelected) && styles.seatTextWhite
            ]}>{seatId}</Text>
          </TouchableOpacity>
        );
      }
      
      grid.push(
        <View key={rowLetter} style={styles.row}>
          {rowSeats}
        </View>
      );
    }
    return grid;
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#e50914" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        
        <View style={styles.screenIndicator}>
          <View style={styles.screenCurve} />
          <Text style={styles.screenText}>TELA</Text>
        </View>

        <View style={styles.gridContainer}>
          {renderGrid()}
        </View>

        <View style={styles.legendContainer}>
          <View style={styles.legendItem}>
            <View style={[styles.seatLegend, styles.seatAvailable]} />
            <Text style={styles.legendText}>Livre</Text>
          </View>
          <View style={styles.legendItem}>
            <View style={[styles.seatLegend, styles.seatSelected]} />
            <Text style={styles.legendText}>Selecionado</Text>
          </View>
          <View style={styles.legendItem}>
            <View style={[styles.seatLegend, styles.seatOccupied]} />
            <Text style={styles.legendText}>Ocupado</Text>
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <View style={styles.footerInfo}>
          <Text style={styles.footerLabel}>Assentos selecionados:</Text>
          <Text style={styles.footerValue}>{selectedSeats.length > 0 ? selectedSeats.join(', ') : 'Nenhum'}</Text>
        </View>
        <TouchableOpacity 
          style={[styles.button, selectedSeats.length === 0 && styles.buttonDisabled]} 
          onPress={handleContinue}
          disabled={selectedSeats.length === 0}
        >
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
  scrollContent: {
    padding: 24,
    alignItems: 'center',
  },
  screenIndicator: {
    width: '100%',
    alignItems: 'center',
    marginBottom: 40,
  },
  screenCurve: {
    width: '80%',
    height: 10,
    backgroundColor: '#444',
    borderBottomLeftRadius: 50,
    borderBottomRightRadius: 50,
    shadowColor: '#fff',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 5,
  },
  screenText: {
    color: '#666',
    marginTop: 12,
    fontWeight: 'bold',
    letterSpacing: 4,
  },
  gridContainer: {
    alignItems: 'center',
    gap: 12,
  },
  row: {
    flexDirection: 'row',
    gap: 8,
  },
  seat: {
    width: 32,
    height: 32,
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
  },
  seatAvailable: {
    backgroundColor: 'transparent',
    borderColor: '#555',
  },
  seatSelected: {
    backgroundColor: '#e50914',
    borderColor: '#e50914',
  },
  seatOccupied: {
    backgroundColor: '#333',
    borderColor: '#333',
  },
  seatText: {
    fontSize: 10,
    color: '#888',
    fontWeight: 'bold',
  },
  seatTextWhite: {
    color: '#fff',
  },
  legendContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 24,
    marginTop: 40,
    marginBottom: 20,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  seatLegend: {
    width: 20,
    height: 20,
    borderRadius: 4,
    borderWidth: 1,
  },
  legendText: {
    color: '#aaa',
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
    paddingVertical: 12,
    borderRadius: 8,
  },
  buttonDisabled: {
    backgroundColor: '#444',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
