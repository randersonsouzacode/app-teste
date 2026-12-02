import { Link, Tabs } from 'expo-router';

import { HeaderButton } from '../../components/HeaderButton';
import { TabBarIcon } from '../../components/TabBarIcon';


export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: 'black',
      }}>
      <Tabs.Screen
        name="index"
        options={{
          tabBarLabel: 'Inicio',
          headerTitle: 'Code Shark', // Nome do app superior
          tabBarIcon: ({ color }) => <TabBarIcon name="home-outline" color={color as string} />,
          headerRight: () => (
            <Link href="/modal" asChild>
              <HeaderButton />
            </Link>
          ),
        }}
      />

<Tabs.Screen
        name="relatorio"
        options={{
          title: 'relatorio',
          tabBarIcon: ({ color }) => <TabBarIcon name="person-outline" color={color as string} />,
        }}
      />

      <Tabs.Screen
        name="two"
        options={{
          title: 'Perfil',
          tabBarIcon: ({ color }) => <TabBarIcon name="person-outline" color={color as string} />,
        }}
      />

      



    </Tabs>
    
  );
}
