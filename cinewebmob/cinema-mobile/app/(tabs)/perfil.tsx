import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useAuth } from '../../src/hooks/useAuth';
import { useRouter } from 'expo-router';
import { User, LogOut, Settings, CircleHelp } from 'lucide-react-native';

export default function Perfil() {
  const { user, signOut } = useAuth();
  const router = useRouter();

  if (!user) {
    return (
      <View style={styles.container}>
        <View style={styles.unauthContainer}>
          <Text style={styles.title}>Perfil</Text>
          <Text style={styles.subtitle}>Faça login para gerenciar sua conta.</Text>
          <TouchableOpacity style={styles.loginButton} onPress={() => router.push('/(auth)/login')}>
            <Text style={styles.loginButtonText}>Fazer Login</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.profileHeader}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{user.nome.charAt(0).toUpperCase()}</Text>
        </View>
        <Text style={styles.name}>{user.nome}</Text>
        <Text style={styles.email}>{user.email}</Text>
      </View>

      <View style={styles.optionsList}>
        <TouchableOpacity style={styles.optionItem}>
          <User color="#ccc" size={24} />
          <Text style={styles.optionText}>Meus Dados</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.optionItem}>
          <Settings color="#ccc" size={24} />
          <Text style={styles.optionText}>Configurações</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.optionItem}>
          <CircleHelp color="#ccc" size={24} />
          <Text style={styles.optionText}>Ajuda e Suporte</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.optionItem, styles.logoutItem]} onPress={signOut}>
          <LogOut color="#e50914" size={24} />
          <Text style={styles.logoutText}>Sair da Conta</Text>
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
  unauthContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#aaa',
    marginBottom: 24,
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
  profileHeader: {
    alignItems: 'center',
    paddingVertical: 40,
    borderBottomWidth: 1,
    borderBottomColor: '#222',
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#e50914',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  avatarText: {
    fontSize: 32,
    color: '#fff',
    fontWeight: 'bold',
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  email: {
    fontSize: 14,
    color: '#888',
  },
  optionsList: {
    padding: 16,
  },
  optionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#222',
    gap: 16,
  },
  optionText: {
    color: '#ccc',
    fontSize: 16,
  },
  logoutItem: {
    marginTop: 20,
    borderBottomWidth: 0,
  },
  logoutText: {
    color: '#e50914',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
