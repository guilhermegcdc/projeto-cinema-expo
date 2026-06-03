import { Tabs } from 'expo-router';
import { Home, Film, Clock, Ticket, User } from 'lucide-react-native';

export default function TabsLayout() {
  return (
    <Tabs screenOptions={{
      tabBarActiveTintColor: '#e50914',
      tabBarInactiveTintColor: '#888',
      tabBarStyle: {
        backgroundColor: '#111',
        borderTopColor: '#222',
      },
      headerStyle: {
        backgroundColor: '#111',
      },
      headerTintColor: '#fff',
      headerTitleStyle: {
        fontWeight: 'bold',
      },
    }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'CineWeb',
          tabBarLabel: 'Início',
          tabBarIcon: ({ color }) => <Home color={color} size={24} />,
        }}
      />
      <Tabs.Screen
        name="filmes"
        options={{
          title: 'Em Cartaz',
          tabBarLabel: 'Filmes',
          tabBarIcon: ({ color }) => <Film color={color} size={24} />,
        }}
      />
      <Tabs.Screen
        name="sessoes"
        options={{
          title: 'Programação',
          tabBarLabel: 'Sessões',
          tabBarIcon: ({ color }) => <Clock color={color} size={24} />,
        }}
      />
      <Tabs.Screen
        name="ingressos"
        options={{
          title: 'Meus Ingressos',
          tabBarLabel: 'Ingressos',
          tabBarIcon: ({ color }) => <Ticket color={color} size={24} />,
        }}
      />
      <Tabs.Screen
        name="perfil"
        options={{
          title: 'Meu Perfil',
          tabBarLabel: 'Perfil',
          tabBarIcon: ({ color }) => <User color={color} size={24} />,
        }}
      />
    </Tabs>
  );
}
