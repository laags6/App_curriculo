import { StyleSheet, View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons'
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';

export default function SobreMim() {
  return (
    <View style={styles.container}>
      
      <Text style={styles.titulo}>Sobre Mim</Text>

      <View style={styles.lista}>
        <View style={styles.bolha}> 
          <Ionicons style={styles.icon} name="location" size={16} color="#5dc9c3ff"/>
          <Text>18 anos</Text>
        </View>

        <View style={styles.bolha}> 
          <Ionicons style={styles.icon} name="location" size={16} color="#5dc9c3ff" /> 
          <Text>Olinda, Pernambuco</Text>
        </View>

        <View style={styles.bolha}> 
          <FontAwesome5 style={styles.icon} name="laptop-code" size={16} color="#5dc9c3ff"/>
          <Text>Estudo Análise e Desenvolvimento de Sistemas</Text>
        </View>

        <View style={styles.bolha}> 
          <Ionicons style={styles.icon} name="brush" size={16} color="#5dc9c3ff"/>
          <Text>Curto unir tecnologia e design para criar experiências criativas</Text>
        </View>

        <View style={styles.bolha}> 
          <Ionicons style={styles.icon} name="book" size={16} color="#5dc9c3ff"/>
          <Text>Busco sempre aprender e evoluir em UX/UI e desenvolvimento</Text>
        </View>   

      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'flex-start',
    marginTop: 30,
    marginHorizontal: 15,
  },

  titulo: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#206966ff',
    paddingBottom: 5,
  },

  lista: {
    marginRight: 35,
  },

  bolha: {
    backgroundColor: '#ffffffff',
    borderRadius: 10,
    padding: 5,
    marginBottom: 5,
    alignSelf: 'flex-start',
    alignItems: 'center',
    flexDirection: 'row',
  },

  icon: {
    paddingRight: 6,
  }

});