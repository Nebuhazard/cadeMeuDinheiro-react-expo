import { Picker } from '@react-native-picker/picker';
import { useRouter } from 'expo-router';
import { useContext, useState } from 'react';
import { Button, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import Toast from 'react-native-toast-message';
import { AppContext } from './_layout';

export default function AdicionarCompra() {
  const { gastos, setGastos } = useContext(AppContext);
  const router = useRouter();

  // Extrair categorias únicas das tabelas já existentes
  const categoriasUnicas = Array.from(new Set(gastos.map(g => g.tabela)));

  const [tabelaSelecionada, setTabelaSelecionada] = useState(categoriasUnicas[0] || '');
  const [descricao, setDescricao] = useState('');
  const [valor, setValor] = useState('');
  const [detalhe, setDetalhe] = useState('');
  const [novaTabela, setNovaTabela] = useState('');

  const limparCampos = () => {
    setDescricao('');
    setValor('');
    setDetalhe('');
    setNovaTabela('');
  };

  const salvarCompra = () => {
    const valorNumerico = parseFloat(valor.replace(',', '.'));
    const tabelaFinal = novaTabela.trim() || tabelaSelecionada;

    if (!descricao || isNaN(valorNumerico) || !tabelaFinal) {
      Toast.show({
        type: 'error',
        text1: 'Erro',
        text2: 'Preencha todos os campos obrigatórios!',
        position: 'bottom',
      });
      return;
    }

    // Gerar id incremental: maior id atual + 1 ou 1 se não houver gastos ainda
    const novoId = gastos.length > 0 ? Math.max(...gastos.map(g => g.id)) + 1 : 1;

    const novoGasto = {
      id: novoId,
      descricao,
      valor: valorNumerico,
      tabela: tabelaFinal,
      detalhe: detalhe.trim() || '',
      pago: true, // <=== Aqui marca a compra como paga automaticamente
    };

    setGastos([...gastos, novoGasto]);
    limparCampos();

    Toast.show({
      type: 'success',
      text1: 'Sucesso',
      text2: 'Compra adicionada com sucesso!',
      position: 'bottom',
    });
  };

  return (
    <ScrollView contentContainerStyle={estilos.container}>
      <Text style={estilos.titulo}>Adicionar Nova Compra</Text>

      {/* CATEGORIA/TABELA */}
      <Text style={estilos.label}>Categoria / Tabela</Text>
      <Picker
        selectedValue={tabelaSelecionada}
        onValueChange={(itemValue) => setTabelaSelecionada(itemValue)}
        style={estilos.picker}
      >
        {categoriasUnicas.map((categoria) => (
          <Picker.Item key={categoria} label={categoria} value={categoria} />
        ))}
      </Picker>

      {/* NOVA TABELA */}
      <Text style={estilos.label}>Ou criar nova tabela</Text>
      <TextInput
        style={estilos.input}
        placeholder="Nova categoria"
        value={novaTabela}
        onChangeText={setNovaTabela}
      />

      {/* DESCRIÇÃO */}
      <Text style={estilos.label}>Descrição</Text>
      <TextInput
        style={estilos.input}
        placeholder="Ex: Celular"
        value={descricao}
        onChangeText={setDescricao}
      />

      {/* VALOR */}
      <Text style={estilos.label}>Valor (R$)</Text>
      <TextInput
        style={estilos.input}
        placeholder="Ex: 1000,00"
        value={valor}
        onChangeText={setValor}
        keyboardType="numeric"
      />

      {/* DETALHE */}
      <Text style={estilos.label}>Detalhe (opcional)</Text>
      <TextInput
        style={estilos.input}
        placeholder="Ex: Comprado à vista, modelo X"
        value={detalhe}
        onChangeText={setDetalhe}
      />

      {/* BOTÕES */}
      <View style={estilos.botoes}>
        <Button title="Salvar Compra" onPress={salvarCompra} />
        <View style={estilos.espaco} />
        <Button title="Gestão de Gastos" onPress={() => router.push('/gestao-gastos')} />
        <View style={estilos.espaco} />
        <Button title="Voltar" onPress={() => router.back()} />
      </View>
    </ScrollView>
  );
}

const estilos = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#fff',
    padding: 20,
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    marginTop: 15,
  },
  input: {
    borderWidth: 1,
    borderColor: '#999',
    padding: 10,
    borderRadius: 8,
    marginBottom: 10,
  },
  picker: {
    borderWidth: 1,
    borderColor: '#999',
    borderRadius: 8,
    backgroundColor: '#eee',
  },
  botoes: {
    marginTop: 30,
    gap: 12,
  },
  espaco: {
    height: 10,
  },
});
