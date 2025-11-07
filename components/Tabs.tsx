import React, { useState } from 'react';
import { StyleSheet, View, TouchableOpacity, Text } from 'react-native';
import SobreMim from './SobreMim';
import Experiencias from './Experiencias';
import Formacao from './Formacao';

type TabType = 'sobre' | 'experiencias' | 'formacao';

export default function Tabs() {
  const [abaAtiva, setAbaAtiva] = useState<TabType>('sobre');

  const renderConteudo = () => {
    switch (abaAtiva) {
      case 'sobre':
        return <SobreMim />;
      case 'experiencias':
        return <Experiencias />;
      case 'formacao':
        return <Formacao />;
      default:
        return <SobreMim />;
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.navegacao}>
        <TouchableOpacity
          style={[styles.botaoAba,abaAtiva === 'sobre' && styles.botaoAbaAtivo]}
            onPress={() => setAbaAtiva('sobre')}>
          <Text style={[styles.textoAba,abaAtiva === 'sobre' && styles.textoAbaAtivo]}>
            Sobre Mim
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.botaoAba,abaAtiva === 'experiencias' && styles.botaoAbaAtivo]}
            onPress={() => setAbaAtiva('experiencias')}
        >
          <Text style={[
            styles.textoAba,abaAtiva === 'experiencias' && styles.textoAbaAtivo]}>
            Experiências
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.botaoAba,abaAtiva === 'formacao' && styles.botaoAbaAtivo]}
          onPress={() => setAbaAtiva('formacao')}>
          <Text style={[styles.textoAba,abaAtiva === 'formacao' && styles.textoAbaAtivo]}>
            Formação
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.conteudo}>
        {renderConteudo()}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  navegacao: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    marginHorizontal: 15,
    marginTop: 20,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e6e6e6',
    overflow: 'hidden',
  },
  botaoAba: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  botaoAbaAtivo: {
    backgroundColor: '#c1e6de',
  },
  textoAba: {
    fontSize: 14,
    fontWeight: '500',
    color: '#666',
  },
  textoAbaAtivo: {
    color: '#206966',
    fontWeight: 'bold',
  },
  conteudo: {
    flex: 1,
  },

});