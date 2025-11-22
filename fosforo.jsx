import { ScrollView, View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';

export default function Robo() {
  const navigation = useNavigation();

  const atributos = {
    Inteligência: 40,
    Poder: 70,
    Força: 90,
    Resistência: 60,
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.area}>
        {/* Botão de voltar no topo */}
        <TouchableOpacity style={styles.voltar} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#000000ff" />
          <Text style={styles.voltarTexto}>Voltar</Text>
        </TouchableOpacity>

        {/* Título da tela */}
        <Text style={styles.titulo}>Fósforo</Text>

        {/* Imagem principal centralizada */}
        <Image source={require('./assets/fosforo.png')} style={styles.imgLogo} />

        {/* Tabela de atributos */}
        <View style={styles.tabela}>
          {Object.entries(atributos).map(([nome, valor]) => (
            <View key={nome} style={styles.linha}>
              <Text style={styles.label}>{nome}</Text>
              <View style={styles.barraContainer}>
                <View style={[styles.barra, { width: `${valor}%` }]} />
              </View>
              <Text style={styles.valor}>{valor}</Text>
            </View>
          ))}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#adf625ff',
    flex: 1,
  },
  area: {
    width: '100%',
    alignItems: 'center',
    paddingVertical: 20,
  },
  voltar: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    marginLeft: 20,
    marginBottom: 10,
  },
  voltarTexto: {
    color: '#000000ff',
    fontSize: 18,
    marginLeft: 5,
  },
  titulo: {
    color: '#000000ff',
    fontSize: 40,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  imgLogo: {
    width: '90%',
    height: 100,
    resizeMode: 'contain',
    marginBottom: 20,
  },
  tabela: {
    width: '90%',
  },
  linha: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  label: {
    flex: 1,
    fontSize: 18,
    color: '#333',
  },
  barraContainer: {
    flex: 3,
    height: 10,
    backgroundColor: '#ddd',
    borderRadius: 5,
    overflow: 'hidden',
    marginHorizontal: 10,
  },
  barra: {
    height: '100%',
    backgroundColor: '#000000ff',
  },
  valor: {
    width: 40,
    textAlign: 'right',
    fontSize: 16,
    color: '#333',
  },
  imgPrincipal: {
  width: '95%',
  height: 300,
  resizeMode: 'contain',
  marginBottom: 30,
},

tabela: {
  width: '90%',
},

linha: {
  marginBottom: 15,
},

label: {
  color: '#000',
  fontSize: 18,
  marginBottom: 5,
},

barraContainer: {
  backgroundColor: '#333',
  height: 20,
  borderRadius: 10,
  overflow: 'hidden',
},

barra: {
  backgroundColor: '#000000ff',
  height: '100%',
  borderRadius: 10,
},

valor: {
  color: '#000',
  fontSize: 14,
  marginTop: 5,
  textAlign: 'right',
},

});
