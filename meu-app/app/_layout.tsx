import { Drawer } from 'expo-router/drawer';

export default function LayoutGaveta() {
  return (
    <Drawer>
      <Drawer.Screen name="index" options={{ title: 'Início' }} />
      <Drawer.Screen name="perfil" options={{ title: 'Perfil' }} />
      <Drawer.Screen name="configuracao" options={{ title: 'Configurações' }} />
      <Drawer.Screen name="seguranca" options={{ title: 'Segurança' }} />
    </Drawer>
  );
}
