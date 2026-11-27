import { View, Text, StyleSheet } from 'react-native';

export default function Seguranca() {
  return (
    <View style={styles.container}>
      <Text>Tela de Segurança</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
