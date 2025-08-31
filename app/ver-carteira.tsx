import { useRouter } from 'expo-router';
import { useContext } from 'react';
import { Button, ScrollView, StyleSheet, Text, View } from 'react-native';
import { AppContext } from './_layout';

export default function TelaVerCarteira() {
  const contexto = useContext(AppContext);
  const navegador = useRouter();

  const listaGanhos = contexto.ganhos ?? [];
  const listaGastos = contexto.gastos ?? [];
  const listaContasFixas = contexto.contasFixas ?? [];

  // Somar ganhos totais
  const totalGanhos = listaGanhos.reduce(
    (soma, ganho) => soma + (Number(ganho.valor) || 0),
    0
  );

  // Somar gastos totais (todas as compras, pagas ou não)
  const totalGastos = listaGastos.reduce(
    (soma, gasto) => soma + (Number(gasto.valor) || 0),
    0
  );

  // Somar total das contas fixas (valorTotal de todas)
  const totalDividasContasFixas = listaContasFixas.reduce(
    (soma, conta) => soma + (Number(conta.valorTotal) || 0),
    0
  );

  // Somar total pago de gastos (compras pagas)
  const totalPagoGastos = listaGastos
    .filter(gasto => gasto.pago === true)
    .reduce((soma, gasto) => soma + (Number(gasto.valor) || 0), 0);

  // Somar total pago das contas fixas (valorPago)
  const totalPagoContasFixas = listaContasFixas.reduce(
    (soma, conta) => soma + (Number(conta.valorPago) || 0),
    0
  );

  // Somar valor restante a pagar das contas fixas (valorTotal - valorPago)
  const totalFaltaPagarContasFixas = listaContasFixas.reduce(
    (soma, conta) => soma + (Number(conta.valorTotal - conta.valorPago) || 0),
    0
  );

  // Total de dívidas: todas as compras + todas as contas fixas
  const totalDividas = totalGastos + totalDividasContasFixas;

  // Total já pago: compras pagas + contas fixas pagas
  const totalPago = totalPagoGastos + totalPagoContasFixas;

  // Valor disponível no bolso: ganhos - gastos totais
  const valorNoBolso = totalGanhos - totalGastos;

  // Valor que falta pagar: só contas fixas restantes
  const valorRestante = totalFaltaPagarContasFixas;

  // Valor que sobra após pagar dívidas
  const sobraAposContas = valorNoBolso - valorRestante;

  const formatarDinheiro = (valor: number) =>
    valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

  return (
    <ScrollView contentContainerStyle={estilos.tela}>
      <Text style={estilos.titulo}>Resumo da Carteira</Text>

      <Text style={estilos.texto}>Ganhos no mês: {formatarDinheiro(totalGanhos)}</Text>
      <Text style={estilos.texto}>No bolso: {formatarDinheiro(valorNoBolso)}</Text>
      <Text style={estilos.texto}>Sobra após contas: {formatarDinheiro(sobraAposContas)}</Text>

      <Text style={[estilos.texto, estilos.negativo]}>
        Total de dívidas: {formatarDinheiro(totalDividas)}
      </Text>
      <Text style={[estilos.texto, estilos.negativo]}>
        Já pago: {formatarDinheiro(totalPago)}
      </Text>
      <Text style={[estilos.texto, estilos.negativo]}>
        Falta pagar: {formatarDinheiro(valorRestante)}
      </Text>

      {/* GANHOS DETALHADOS */}
      <Text style={estilos.subtitulo}>Ganhos detalhados</Text>
      {listaGanhos.length === 0 ? (
        <Text style={estilos.vazio}>Nenhum ganho registrado.</Text>
      ) : (
        listaGanhos.map((ganho, index) => (
          <Text key={index} style={estilos.item}>
            + {formatarDinheiro(Number(ganho.valor))} — {ganho.motivo}
          </Text>
        ))
      )}

      {/* GASTOS DETALHADOS */}
      <Text style={estilos.subtitulo}>Gastos detalhados</Text>
      {listaGastos.length === 0 ? (
        <Text style={estilos.vazio}>Nenhum gasto registrado.</Text>
      ) : (
        listaGastos.map((gasto) => (
          <Text
            key={gasto.id}
            style={[estilos.item, gasto.pago ? null : estilos.negativo]}
          >
            - {formatarDinheiro(Number(gasto.valor))} — {gasto.descricao} {gasto.pago ? '(Pago)' : '(Não pago)'}
          </Text>
        ))
      )}

      {/* CONTAS FIXAS DETALHADAS */}
      <Text style={estilos.subtitulo}>Contas Fixas (Dívidas)</Text>
      {listaContasFixas.length === 0 ? (
        <Text style={estilos.vazio}>Nenhuma dívida registrada.</Text>
      ) : (
        listaContasFixas.map((conta) => {
          const faltaPagar = conta.valorTotal - conta.valorPago;
          return (
            <View key={conta.id} style={estilos.blocoDivida}>
              <Text style={estilos.item}>
                {conta.nome} — Total: {formatarDinheiro(conta.valorTotal)} | Pago:{' '}
                {formatarDinheiro(conta.valorPago)} | Falta: {formatarDinheiro(faltaPagar)}
              </Text>
            </View>
          );
        })
      )}

      <View style={{ marginTop: 30 }}>
        <Button title="Voltar" onPress={() => navegador.back()} />
      </View>
    </ScrollView>
  );
}

const estilos = StyleSheet.create({
  tela: {
    flexGrow: 1,
    backgroundColor: '#fff',
    alignItems: 'flex-start',
    padding: 20,
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    alignSelf: 'center',
  },
  texto: {
    fontSize: 18,
    marginBottom: 10,
  },
  negativo: {
    color: 'red',
  },
  subtitulo: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 25,
    marginBottom: 10,
  },
  item: {
    fontSize: 16,
    marginBottom: 6,
  },
  vazio: {
    fontSize: 16,
    fontStyle: 'italic',
    color: '#666',
  },
  blocoDivida: {
    marginBottom: 8,
  },
});
