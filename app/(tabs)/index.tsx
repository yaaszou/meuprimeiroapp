import { ScrollView, StyleSheet, Text } from 'react-native';

export default function App() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.p1}>Aplicativo da Yasmin</Text>
      <Text style={styles.p2}>Bem vindos ao meu aplicativo.</Text>
      <Text style={styles.p3}>
        Aqui estamos testando diferentes estilos de parágrafos</Text>
      <Text style={styles.p4}>Escolhi tons de roxo e rosa para deixar o visual mais divertido.</Text>
      <Text style={styles.p5}>Este parágrafo é mais longo, justamente para mostrar a formatação. Utilizei também o alinhamento justificado, para deixar com um ar mais diferente.
      </Text>
      <Text style={styles.p6}>Espero que gostem do meu novo app! xoxo</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 40,
    backgroundColor: '#e9d6ff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  p1: {
    color: '#6b4b9c',
    fontSize: 14,
    marginBottom: 15,
  },
  p2: {
    color: '#6900cc',
    fontSize: 16,
    marginBottom: 15,
    textAlign: 'center',
  },
  p3: {
    color: '#33044e',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  p4: {
    color: '#800080',
    fontSize: 16,
    fontStyle: 'italic',
    marginBottom: 15,
  },
  p5: {
    color: '#9e0752',
    fontSize: 15,
    marginBottom: 15,
    textAlign: 'justify',
  },
  p6: {
    color: '#f847d2',
    fontSize: 12,
    marginBottom: 15,
  },
});