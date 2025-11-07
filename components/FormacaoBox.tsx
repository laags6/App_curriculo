import { StyleSheet, View, Text, Image } from 'react-native'
import FontAwesome from '@expo/vector-icons/FontAwesome'

type BoxProps = {
  titulo: string
  desc: string
  imagem: string
}

export default function Box({ titulo, desc, imagem }: BoxProps) {
  return (
    <View style={styles.box}>
      <Image style={styles.logo} source={{ uri: imagem }} />

      <View style={styles.conteudo}>
        <View style={styles.tituloIcone}>
          <FontAwesome name="graduation-cap" size={16} color="#41918dff" />
          <Text style={styles.instituicao}>{titulo}</Text>
        </View>

        <Text style={styles.desc}>{desc}</Text>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
    box: {
        alignItems: 'center',
        width: '100%',
        maxWidth: 320,
        marginTop: 20,
        marginHorizontal: 15,
        paddingVertical: 40,
        paddingHorizontal: 10,
        backgroundColor: '#fff',
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#e6e6e6',
    },

    logo: {
        width: 276,
        height: 160,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#e6e6e6',
        padding: 10,
    },

    conteudo: {
        width: '100%',
        marginTop: 12,
        paddingHorizontal: 10,
    },

    tituloIcone: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 4,
    },

    instituicao: {
        marginLeft: 6,
        maxWidth: 250,
        fontSize: 17,
        fontWeight: 'bold',
        color: '#206966',
    },

    desc: {
        marginTop: 5,
        color: '#333',
        fontSize: 14,
    },

});