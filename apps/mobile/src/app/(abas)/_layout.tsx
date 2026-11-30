import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router/js-tabs';
import { cores } from '../../tema/tokens';

type NomeIcone = keyof typeof Ionicons.glyphMap;

const abas: { nome: string; titulo: string; icone: NomeIcone; iconeAtivo: NomeIcone }[] = [
  { nome: 'index', titulo: 'Início', icone: 'home-outline', iconeAtivo: 'home' },
  { nome: 'explorar', titulo: 'Explorar', icone: 'compass-outline', iconeAtivo: 'compass' },
  { nome: 'agenda', titulo: 'Agenda', icone: 'calendar-outline', iconeAtivo: 'calendar' },
  { nome: 'perfil', titulo: 'Perfil', icone: 'person-outline', iconeAtivo: 'person' },
];

/** 4 abas com rótulo sempre visível. Aba ativa em laranja escuro (D4). */
export default function LayoutAbas() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: cores.laranjaEscuro,
        tabBarInactiveTintColor: cores.cinzaTexto,
        tabBarStyle: { backgroundColor: cores.creme, borderTopColor: cores.borda },
        tabBarLabelStyle: { fontSize: 12, fontWeight: '700' },
        tabBarItemStyle: { minHeight: 48 },
      }}
    >
      {abas.map((a) => (
        <Tabs.Screen
          key={a.nome}
          name={a.nome}
          options={{
            title: a.titulo,
            tabBarLabel: a.titulo,
            tabBarAccessibilityLabel: a.titulo,
            tabBarIcon: ({ focused, color, size }) => (
              <Ionicons name={focused ? a.iconeAtivo : a.icone} color={String(color)} size={size} />
            ),
          }}
        />
      ))}
    </Tabs>
  );
}
