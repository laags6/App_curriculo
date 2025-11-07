import { StyleSheet, View, Text, Image } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
        <Image style={styles.foto} source={require('../assets/me.jpeg')}></Image>
        <Text style={styles.nome}>Larissa Beatiz</Text>
        <Text style={styles.desc} >Estudante de Analise e Desenvolvimento de Sistemas</Text>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    backgroundColor: '#c1e6deff',
    borderRadius: 12,
    paddingLeft: 60,
    paddingRight: 60,
    paddingTop: 60,
    paddingBottom: 30,
  },


  foto: {
    width: 120,
    height: 120,
    borderRadius: 100,
  },

  nome: {
    textAlign: 'center',
    fontSize: 24,
    fontWeight: 'bold',
    color: '#206966ff',


  },

  desc: {
    textAlign: 'center',
    color: '#206966ff',
  }

});