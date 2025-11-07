import { StyleSheet, View, Text, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons'
import Box from './FormacaoBox';

export default function Formacao() {
  return (
    <View style={styles.container}>
        <Text style={styles.titulo}>Formações</Text>

        <View style={styles.boxes}>
            <Box
                titulo="Mediotec Senac (2022–2024)"
                desc="Ensino médio técnico em Tecnologia da Informação"
                imagem="https://assets.b9.com.br/wp-content/uploads/2012/08/023.jpg"
            />

            <Box
                titulo="Faculdade Senac Pernambuco (2025–2027 • Cursando)"
                desc="Análise e Desenvolvimento de Sistemas"
                imagem="https://assets.b9.com.br/wp-content/uploads/2012/08/023.jpg"
            />

            <Box
                titulo="Cesar School (Cursando • 2 meses)"
                desc="Curso Design Orientado por Dados"
                imagem="https://upload.wikimedia.org/wikipedia/commons/b/b6/Logo_CESAR.png"
            />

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
        textAlign: 'right',
        fontSize: 20,
        fontWeight: 'bold',
        color: '#206966ff',
        paddingBottom: 5,
    },

    boxes: {
        alignItems: 'center',
    },
   

});