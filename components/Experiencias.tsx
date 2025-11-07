import { StyleSheet, View, Text } from 'react-native'

export default function Experiencias() {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Experiências</Text>

      <View style={styles.lista}>
        <View style={styles.item}>
          <Text style={styles.dot}>•</Text>
          <Text style={styles.texto}>
            Designer em duas startups: Núria (organização estudantil) e Critic Level (jogos e tecnologia)
          </Text>
        </View>

        <View style={styles.item}>
          <Text style={styles.dot}>•</Text>
          <Text style={styles.texto}>
            Participação em eventos de inovação e tecnologia como Sebrae Startups, SNCT Paulista, Rec’n’Play e Campus Party
          </Text>
        </View>

        <View style={styles.item}>
          <Text style={styles.dot}>•</Text>
          <Text style={styles.texto}>
            Desenvolvimento de soluções de gamificação para o Banco do Brasil durante um projeto real pela Residência Tecnologia
          </Text>
        </View>

        <View style={styles.item}>
          <Text style={styles.dot}>•</Text>
          <Text style={styles.texto}>
            Criação de um sistema de gerenciamento de ocorrências para o Corpo de Bombeiros em projeto integrador
          </Text>
        </View>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    marginTop: 30,
    marginHorizontal: 15,
    alignItems: 'flex-start',
  },

  titulo: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#206966ff',
    marginBottom: 10,
  },

  lista: {
    marginRight: 40,
  },

  item: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 8,
  },

  dot: {
    fontSize: 30,
    color: '#5dc9c3ff',
    marginRight: 6,
    lineHeight: 24,
  },

  texto: {
    textAlign: 'justify',
  },
})
