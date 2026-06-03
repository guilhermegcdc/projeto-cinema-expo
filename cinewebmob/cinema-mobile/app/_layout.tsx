import { Stack } from 'expo-router';
import { AuthProvider } from '../src/contexts/AuthContext';
import { StatusBar } from 'expo-status-bar';

export default function RootLayout() {
  return (
    <AuthProvider>
      <StatusBar style="light" />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(auth)" options={{ headerShown: false }} />
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="filme/[id]" options={{ headerShown: true, title: 'Detalhes do Filme', headerStyle: { backgroundColor: '#1a1a1a' }, headerTintColor: '#e50914' }} />
        <Stack.Screen name="sessao/[id]" options={{ headerShown: true, title: 'Sessão', headerStyle: { backgroundColor: '#1a1a1a' }, headerTintColor: '#e50914' }} />
        <Stack.Screen name="compra/assentos" options={{ headerShown: true, title: 'Escolher Assentos', headerStyle: { backgroundColor: '#1a1a1a' }, headerTintColor: '#e50914' }} />
        <Stack.Screen name="compra/lanches" options={{ headerShown: true, title: 'Lanches e Combos', headerStyle: { backgroundColor: '#1a1a1a' }, headerTintColor: '#e50914' }} />
        <Stack.Screen name="compra/resumo" options={{ headerShown: true, title: 'Resumo do Pedido', headerStyle: { backgroundColor: '#1a1a1a' }, headerTintColor: '#e50914' }} />
        <Stack.Screen name="compra/comprovante" options={{ headerShown: true, title: 'Comprovante', headerStyle: { backgroundColor: '#1a1a1a' }, headerTintColor: '#e50914', headerLeft: () => null }} />
      </Stack>
    </AuthProvider>
  );
}
