import { Drawer } from 'expo-router/drawer';
import { StyleSheet } from 'react-native';

export default function LayoutGaveta() {
  return (
    <Drawer>
      <Drawer.Screen name="index" options={{ title: 'Início' }} />
      <Drawer.Screen name="screens/perfil" options={{ title: 'Perfil' }} />
      <Drawer.Screen name="screens/configuracao" options={{ title: 'Configurações' }} />
      <Drawer.Screen name="screens/seguranca" options={{ title: 'Segurança' }} />
    </Drawer>
  );
}
