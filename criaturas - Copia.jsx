import { ScrollView, View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';

export default function Criaturas() {
  const navigation = useNavigation();

  return (
    <ScrollView style={styles.container}>
      <View style={styles.area}>
        <Image source={require('./assets/logo.webp')} style={styles.imgLogo} />
        <Image source={require('./assets/team.webp')} style={styles.img} />

        {/* Botão para navegar para a aba Doninha */}
        <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('Doninha')}>
          <Text style={styles.buttonText}>Ir para Doninha</Text>
        </TouchableOpacity>

        {/* Botão para navegar para a aba Dr. Fósforo */}
        <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('Dr. Fósforo')}>
          <Text style={styles.buttonText}>Ir para Dr. Fósforo</Text>
        </TouchableOpacity>

        {/* Botão para navegar para a aba A Noiva */}
        <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('A Noiva')}>
          <Text style={styles.buttonText}>Ir para A Noiva</Text>
        </TouchableOpacity>

        {/* Botão para navegar para a aba Robô */}
        <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('Robô')}>
          <Text style={styles.buttonText}>Ir para Robô</Text>
        </TouchableOpacity>

         <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('Nanaue')}>
          <Text style={styles.buttonText}>Ir para Nanaue</Text>
        </TouchableOpacity>

         <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('Nina')}>
          <Text style={styles.buttonText}>Ir para Nina</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#000',
    flex: 1,
  },
  area: {
    marginTop: -30,
    width: '100%',
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
  },
  titulo: {
    color: '#FFF',
    fontSize: 60,
    fontWeight: '900',
    textAlign: 'center',
  },
  imgLogo: {
    width: '90%',
    marginLeft: 'auto',
    marginRight: 'auto',
    height: 380,
    resizeMode: 'contain',
  },
  img: {
    width: '100%',
    marginTop: -150,
    marginBottom: -60,
    marginLeft: 'auto',
    marginRight: 'auto',
    height: 380,
    resizeMode: 'contain',
  },
  button: {
    backgroundColor: '#CCC',
    padding: 10,
    width: '60%',
    marginLeft: 'auto',
    marginRight: 'auto',
    marginTop: 20,
  },
  buttonText: {
    textAlign: 'center',
    fontSize: 24,
    fontWeight: 700,
  },
});
