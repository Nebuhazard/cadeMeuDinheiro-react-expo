import { useRouter } from 'expo-router';
import { useContext, useState } from 'react';
import {
  Alert,
  Button,
  FlatList,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { AppContext } from './_layout';

type ContaFixa = {
  id: number;
  nome: string;
  valorTotal: number;
  valorPago: number;
  detalhe: string;
  pago: boolean;
};

export default function TelaContasFixas() {
  const { contasFixas, setContasFixas } = useContext(AppContext);
  const router = useRouter();

  // Estados para o formulário
  const [motivo, setMotivo] = useState('');
  const [valor, setValor] = useState('');
  const [detalhe, setDetalhe] = useState('');
  const [pago, setPago] = useState(false);

  // Função para adicionar uma conta fixa
  function adicionarContaFixa() {
    // Troca vírgula por ponto e tenta converter para número
    const valorNumerico = parseFloat(valor.replace(',', '.'));

    if (!motivo.trim()) {
      Alert.alert('Erro', 'Preencha o motivo da conta fixa.');
      return;
    }

    if (isNaN(valorNumerico) || valorNumerico <= 0) {
      Alert.alert('Erro', 'Informe um valor válido maior que zero.');
      return;
    }

    const novaConta: ContaFixa = {
      id: Date.now(),
      nome: motivo.trim(),
      valorTotal: valorNumerico,
      valorPago: pago ? valorNumerico : 0,
      detalhe: detalhe.trim(),
      pago,
    };

    setContasFixas([...contasFixas, novaConta]);

    // Limpa o formulário
    setMotivo('');
    setValor('');
    setDetalhe('');
    setPago(false);
  }

  // Alterna o status pago da conta fixa
  function togglePago(id: number) {
    const atualizadas = contasFixas.map(c => {
      if (c.id === id) {
        const novoPago = !c.pago;
        return {
          ...c,
          pago: novoPago,
          valorPago: novoPago ? c.valorTotal : 0,
        };
      }
      return c;
    });
    setContasFixas(atualizadas);
  }

  return (
    <View style={estilos.tela}>
      <Text style={estilos.titulo}>Contas Fixas Mensais</Text>

      {/* Formulário */}
      <View style={estilos.form}>
        <TextInput
          style={estilos.input}
          placeholder="Motivo (ex: Faculdade)"
          value={motivo}
          onChangeText={setMotivo}
        />
        <TextInput
          style={estilos.input}
          placeholder="Valor (ex: 360,00)"
          keyboardType="numeric"
          value={valor}
          onChangeText={text => setValor(text.replace(/[^0-9,\.]/g, ''))} // permite só números, vírgula e ponto
        />
        <TextInput
          style={estilos.input}
          placeholder="Detalhe (ex: pagar até dia 10)"
          value={detalhe}
          onChangeText={setDetalhe}
        />
        <View style={estilos.switchContainer}>
          <Text>Pago?</Text>
          <Switch value={pago} onValueChange={setPago} />
        </View>
        <Button title="Adicionar Conta Fixa" onPress={adicionarContaFixa} />
      </View>

      {/* Lista */}
      <FlatList
        style={{ marginTop: 20 }}
        data={contasFixas}
        keyExtractor={item => item.id.toString()}
        ListEmptyComponent={<Text>Nenhuma conta fixa cadastrada.</Text>}
        renderItem={({ item }) => (
          <View style={estilos.item}>
            <Text style={[estilos.colunaFlex2]}>{item.nome}</Text>
            <Text style={[estilos.colunaFlex1]}>R$ {item.valorTotal.toFixed(2)}</Text>
            <Text style={[estilos.colunaFlex2]}>{item.detalhe || '-'}</Text>
            <TouchableOpacity
              style={[
                estilos.botaoPago,
                { backgroundColor: item.pago ? '#28a745' : '#ccc' },
              ]}
              onPress={() => togglePago(item.id)}
            >
              <Text style={estilos.botaoTexto}>{item.pago ? 'Sim' : 'Não'}</Text>
            </TouchableOpacity>
          </View>
        )}
      />

      <Button title="Voltar" onPress={() => router.back()} />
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
    marginBottom: 15,
    textAlign: 'center',
  },
  form: {
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 15,
    borderRadius: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#999',
    borderRadius: 6,
    padding: 8,
    marginBottom: 10,
  },
  switchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    justifyContent: 'space-between',
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 0.5,
    borderColor: '#ddd',
    paddingVertical: 10,
  },
  colunaFlex1: {
    flex: 1,
  },
  colunaFlex2: {
    flex: 2,
  },
  botaoPago: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 5,
    borderRadius: 6,
  },
  botaoTexto: {
    color: 'white',
    fontWeight: 'bold',
  },
});
