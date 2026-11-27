import { View, Text, StyleSheet } from 'react-native';

export default function Seguranca() {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Segurança</Text>
      <View style={styles.separador} />
      <Text>Tela de segurança do aplicativo.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#efefef',
    padding: 25,
  },
  titulo: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  separador: {
    marginVertical: 50,
    height: 1,
    width: '80%',
    borderWidth: 1,
    borderColor: 'red',
    backgroundColor: 'red',
  },
});