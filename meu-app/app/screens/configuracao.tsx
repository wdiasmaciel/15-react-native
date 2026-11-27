import { View, Text, StyleSheet } from 'react-native';

export default function Configuracao() {
  return (
    <View style={styles.container}>
      <Text>Tela de Configurações do Sistema</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
