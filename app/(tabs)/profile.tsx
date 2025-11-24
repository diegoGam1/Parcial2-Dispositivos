import { StyleSheet, Text, View } from 'react-native';

export default function ProfileScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Mi Perfil - DIEGO GAMARRA</Text>
      
      <View style={styles.infoContainer}>
        <Text style={styles.infoText}>Email: diegoivang2004@gmail.com</Text>
        <Text style={styles.infoText}>Carrera: Lic. Informática</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 30,
    textAlign: 'center',
  },
  infoContainer: {
    alignItems: 'flex-start',
  },
  infoText: {
    fontSize: 18,
    marginBottom: 10,
  },
});