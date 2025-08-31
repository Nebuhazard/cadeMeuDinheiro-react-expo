import { useRouter } from 'expo-router';
import React, { useContext, useState } from 'react';
import {
  FlatList,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import Toast from 'react-native-toast-message';
import { AppContext } from './_layout';

export default function EditarCompra() {
  const { gastos, setGastos } = useContext(AppContext);
  const router = useRouter();

  const [gastoSelecionado, setGastoSelecionado] = useState<number | null>(null);
  const [descricao, setDescricao] = useState('');
  const [valor, setValor] = useState('');
  const [tabela, setTabela] = useState('');
  const [detalhe, setDetalhe] = useState('');

  const selecionarGasto = (id: number) => {
    const gasto = gastos.find(g => g.id === id);
    if (gasto) {
      setGastoSelecionado(id);
      setDescricao(gasto.descricao);
      setValor(gasto.valor.toString());
      setTabela(gasto.tabela);
      setDetalhe(gasto.detalhe ?? '');
    }
  };

  const salvarAlteracoes = () => {
    if (!descricao || !valor || !tabela) {
      Toast.show({
        type: 'error',
        text1: 'Preencha todos os campos obrigatórios.',
      });
      return;
    }

    const valorNumerico = parseFloat(valor);
    if (isNaN(valorNumerico)) {
      Toast.show({
        type: 'error',
        text1: 'Valor inválido.',
      });
      return;
    }

    const novosGastos = gastos.map(g =>
      g.id === gastoSelecionado
        ? { ...g, descricao, valor: valorNumerico, tabela, detalhe }
        : g
    );
    setGastos(novosGastos);

    Toast.show({
      type: 'success',
      text1: 'Gasto atualizado com sucesso!',
    });

    limparCampos();
  };

  const excluirGasto = () => {
    if (gastoSelecionado === null) {
      Toast.show({
        type: 'error',
        text1: 'Nenhum gasto selecionado para excluir.',
      });
      return;
    }

    const novosGastos = gastos.filter(g => g.id !== gastoSelecionado);
    setGastos(novosGastos);

    Toast.show({
      type: 'success',
      text1: 'Gasto excluído com sucesso!',
    });

    limparCampos();
  };

  const limparCampos = () => {
    setGastoSelecionado(null);
    setDescricao('');
    setValor('');
    setTabela('');
    setDetalhe('');
  };

  return (
    <ScrollView style={estilos.container}>
      <Text style={estilos.titulo}>Editar ou Excluir Compra</Text>

      {gastos.length === 0 ? (
        <Text style={estilos.aviso}>Nenhuma compra cadastrada.</Text>
      ) : (
        <FlatList
          data={gastos}
          keyExtractor={item => item.id.toString()}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={[
                estilos.itemLista,
                item.id === gastoSelecionado && estilos.itemSelecionado,
              ]}
              onPress={() => selecionarGasto(item.id)}
            >
              <Text style={estilos.itemTexto}>
                #{item.id} - {item.descricao} (R$ {item.valor.toFixed(2)})
              </Text>
            </TouchableOpacity>
          )}
        />
      )}

      {gastoSelecionado !== null && (
        <>
          <Text style={estilos.subtitulo}>Editar Compra #{gastoSelecionado}</Text>

          <TextInput
            style={estilos.input}
            placeholder="Descrição"
            value={descricao}
            onChangeText={setDescricao}
          />
          <TextInput
            style={estilos.input}
            placeholder="Valor"
            value={valor}
            onChangeText={setValor}
            keyboardType="numeric"
          />
          <TextInput
            style={estilos.input}
            placeholder="Tabela"
            value={tabela}
            onChangeText={setTabela}
          />
          <TextInput
            style={[estilos.input, { height: 60 }]}
            placeholder="Detalhe (opcional)"
            value={detalhe}
            onChangeText={setDetalhe}
            multiline
          />

          <TouchableOpacity style={estilos.botaoSalvar} onPress={salvarAlteracoes}>
            <Text style={estilos.textoBotao}>Salvar Alterações</Text>
          </TouchableOpacity>

          <TouchableOpacity style={estilos.botaoExcluir} onPress={excluirGasto}>
            <Text style={estilos.textoBotao}>Excluir Compra</Text>
          </TouchableOpacity>
        </>
      )}

      <TouchableOpacity onPress={() => router.back()} style={estilos.botaoVoltar}>
        <Text style={estilos.textoBotao}>Voltar</Text>
      </TouchableOpacity>

      <Toast />
    </ScrollView>
  );
}

const estilos = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  titulo: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
  },
  subtitulo: {
    fontSize: 18,
    fontWeight: 'bold',
    marginVertical: 10,
  },
  aviso: {
    textAlign: 'center',
    color: '#888',
    marginVertical: 20,
  },
  itemLista: {
    padding: 10,
    backgroundColor: '#f5f5f5',
    marginBottom: 5,
    borderRadius: 6,
  },
  itemSelecionado: {
    backgroundColor: '#cce5ff',
  },
  itemTexto: {
    fontSize: 16,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 6,
    padding: 10,
    marginBottom: 10,
  },
  botaoSalvar: {
    backgroundColor: '#007bff',
    padding: 12,
    borderRadius: 6,
    marginBottom: 10,
  },
  botaoExcluir: {
    backgroundColor: '#dc3545',
    padding: 12,
    borderRadius: 6,
    marginBottom: 10,
  },
  botaoVoltar: {
    backgroundColor: '#6c757d',
    padding: 12,
    borderRadius: 6,
    marginTop: 20,
  },
  textoBotao: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: 'bold',
  },
});
