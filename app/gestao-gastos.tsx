import { useRouter } from 'expo-router';
import { useContext, useState } from 'react';
import { Button, Modal, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Toast from 'react-native-toast-message'; // Importa o Toast
import { AppContext } from './_layout';

export default function TelaGestaoGastos() {
  const { gastos, contasFixas } = useContext(AppContext);
  const router = useRouter();

  const [modalVisible, setModalVisible] = useState(false);
  const [detalheSelecionado, setDetalheSelecionado] = useState('');

  // Organiza gastos por tabela
  const gastosPorTabela: { [tabela: string]: typeof gastos } = {};
  gastos.forEach(gasto => {
    if (!gastosPorTabela[gasto.tabela]) {
      gastosPorTabela[gasto.tabela] = [];
    }
    gastosPorTabela[gasto.tabela].push(gasto);
  });

  const limiteCaracteres = 30;

  // Função para abrir modal só com string garantida
  function abrirModal(detalhe?: string) {
    if (detalhe) {
      setDetalheSelecionado(detalhe);
      setModalVisible(true);
    }
  }

  // Mostrar ID via Toast
  function mostrarID(id: number) {
    Toast.show({
      type: 'info',
      text1: 'ID da Compra',
      text2: `O ID desta compra é: ${id}`,
      position: 'bottom',
      visibilityTime: 2000,
    });
  }

  return (
    <View style={estilos.tela}>
      <Text style={estilos.titulo}>Gestão de Gastos</Text>

      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={estilos.modalBackground}>
          <View style={estilos.modalContainer}>
            <ScrollView>
              <Text style={estilos.modalTexto}>{detalheSelecionado}</Text>
            </ScrollView>
            <Button title="Fechar" onPress={() => setModalVisible(false)} />
          </View>
        </View>
      </Modal>

      {/* Tabelas de gastos agrupadas por tabela */}
      {Object.entries(gastosPorTabela).map(([nomeTabela, lista]) => (
        <View key={nomeTabela} style={estilos.tabelaContainer}>
          <Text style={estilos.nomeTabela}>{nomeTabela.toUpperCase()}</Text>
          <View style={estilos.headerTabela}>
            <Text style={estilos.coluna}>Descrição</Text>
            <Text style={estilos.coluna}>Valor</Text>
            <Text style={estilos.coluna}>Detalhe</Text>
            <Text style={estilos.coluna}>Ações</Text>
          </View>
          {lista.map(item => (
            <View key={item.id} style={estilos.linhaTabela}>
              <Text style={estilos.coluna}>{item.descricao}</Text>
              <Text style={estilos.coluna}>R$ {item.valor.toFixed(2)}</Text>
              <View style={estilos.coluna}>
                {item.detalhe && item.detalhe.length > limiteCaracteres ? (
                  <TouchableOpacity onPress={() => abrirModal(item.detalhe)}>
                    <Text style={estilos.botaoDetalhe}>Ver detalhe</Text>
                  </TouchableOpacity>
                ) : (
                  <Text>{item.detalhe || '-'}</Text>
                )}
              </View>
              <View style={estilos.coluna}>
                <TouchableOpacity onPress={() => mostrarID(item.id)}>
                  <Text style={estilos.botaoID}>Ver ID</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>
      ))}

      {/* Seção para mostrar contas fixas */}
      <View style={estilos.tabelaContainer}>
        <Text style={estilos.nomeTabela}>CONTAS FIXAS</Text>
        <View style={estilos.headerTabela}>
          <Text style={estilos.coluna}>Motivo</Text>
          <Text style={estilos.coluna}>Valor</Text>
          <Text style={estilos.coluna}>Detalhe</Text>
          <Text style={estilos.coluna}>Pago</Text>
        </View>
        {contasFixas.length === 0 ? (
          <Text>Nenhuma conta fixa cadastrada.</Text>
        ) : (
          contasFixas.map(conta => (
            <View key={conta.id} style={estilos.linhaTabela}>
              <Text style={estilos.coluna}>{conta.nome}</Text>
              <Text style={estilos.coluna}>R$ {conta.valorTotal.toFixed(2)}</Text>
              <View style={estilos.coluna}>
                {conta.detalhe && conta.detalhe.length > limiteCaracteres ? (
                  <TouchableOpacity onPress={() => abrirModal(conta.detalhe)}>
                    <Text style={estilos.botaoDetalhe}>Ver detalhe</Text>
                  </TouchableOpacity>
                ) : (
                  <Text>{conta.detalhe || '-'}</Text>
                )}
              </View>
              <Text style={estilos.coluna}>{conta.pago ? 'Sim' : 'Não'}</Text>
            </View>
          ))
        )}
      </View>

      <Button title="Voltar" onPress={() => router.back()} />
      <Toast />
    </View>
  );
}

const estilos = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 20,
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  tabelaContainer: {
    marginBottom: 30,
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    borderRadius: 8,
  },
  nomeTabela: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333',
  },
  headerTabela: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    paddingBottom: 5,
    borderBottomColor: '#ccc',
    marginBottom: 5,
  },
  linhaTabela: {
    flexDirection: 'row',
    paddingVertical: 4,
    borderBottomWidth: 0.5,
    borderBottomColor: '#eee',
  },
  coluna: {
    flex: 1,
    fontSize: 14,
    color: '#555',
  },
  botaoDetalhe: {
    color: '#0066cc',
    textDecorationLine: 'underline',
  },
  botaoID: {
    color: '#cc0000',
    textDecorationLine: 'underline',
  },
  modalBackground: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    padding: 20,
  },
  modalContainer: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 20,
    maxHeight: '80%',
  },
  modalTexto: {
    fontSize: 16,
    marginBottom: 20,
  },
});
