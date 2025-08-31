import { useRouter } from 'expo-router';
import { useContext, useState } from 'react';
import { Button, FlatList, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import Toast from 'react-native-toast-message';
import { AppContext } from './_layout';

export default function TelaGanhos() {
  const { ganhos, setGanhos } = useContext(AppContext);
  const [valor, setValor] = useState('');
  const [motivo, setMotivo] = useState('');
  const router = useRouter();

  const salvarGanho = () => {
    const valorNumerico = parseFloat(valor.replace(',', '.'));

    if (isNaN(valorNumerico) || valorNumerico <= 0 || motivo.trim() === '') {
      Toast.show({
        type: 'error',
        text1: 'Preencha todos os campos corretamente.',
        position: 'bottom',
      });
      return;
    }

    const novoGanho = {
      valor: valorNumerico,
      motivo: motivo.trim(),
    };

    setGanhos([...ganhos, novoGanho]);
    setValor('');
    setMotivo('');

    Toast.show({
      type: 'success',
      text1: 'Ganho registrado!',
      text2: `R$ ${valorNumerico.toFixed(2)} — ${novoGanho.motivo}`,
      position: 'bottom',
    });
  };

  const formatar = (valor: number) =>
    valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

  return (
    <ScrollView contentContainerStyle={estilos.container}>
      <Text style={estilos.titulo}>Ganhos</Text>

      <Text style={estilos.label}>Valor (R$)</Text>
      <TextInput
        style={estilos.input}
        placeholder="Ex: 500,00"
        keyboardType="numeric"
        value={valor}
        onChangeText={setValor}
      />

      <Text style={estilos.label}>Motivo</Text>
      <TextInput
        style={estilos.input}
        placeholder="Ex: Salário, venda de peça, freela..."
        value={motivo}
        onChangeText={setMotivo}
      />

      <View style={estilos.botoes}>
        <Button title="Salvar" onPress={salvarGanho} />
      </View>

      <Text style={estilos.subtitulo}>Ganhos registrados</Text>
      {ganhos.length === 0 ? (
        <Text style={estilos.vazio}>Nenhum ganho adicionado ainda.</Text>
      ) : (
        <FlatList
          data={ganhos}
          keyExtractor={(_, index) => index.toString()}
          renderItem={({ item, index }) => (
            <Text style={estilos.item}>
              #{index + 1} — {formatar(item.valor)} ({item.motivo})
            </Text>
          )}
        />
      )}

      <View style={estilos.botoes}>
        <Button title="Voltar" onPress={() => router.back()} />
      </View>

      <Toast />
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
    textAlign: 'center',
  },
  subtitulo: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 30,
    marginBottom: 10,
  },
  label: {
    fontSize: 16,
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#999',
    borderRadius: 8,
    padding: 10,
    marginBottom: 15,
  },
  botoes: {
    marginTop: 10,
    marginBottom: 30,
  },
  item: {
    fontSize: 16,
    marginBottom: 8,
  },
  vazio: {
    fontStyle: 'italic',
    color: '#888',
  },
});
