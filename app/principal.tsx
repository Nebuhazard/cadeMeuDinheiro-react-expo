import { useRouter } from 'expo-router';
import { Button, StyleSheet, Text, View } from 'react-native';

export default function TelaPrincipal() {
  const router = useRouter();
  return (
    <View style={estilos.tela}>
      <Text style={estilos.titulo}>Menu Principal</Text>
      <View style={estilos.botao}>
        <Button title="Ver Carteira" onPress={() => router.push('/ver-carteira')} />
      </View>
      <View style={estilos.botao}>
        <Button title="ganhos" onPress={() => router.push('/ganhos')} />
      </View>
      <View style={estilos.botao}>
        <Button title="Adicionar Compra" onPress={() => router.push('/adicionar-compra')} />
      </View>
      <View style={estilos.botao}>
        <Button title="Editar Compra" onPress={() => router.push('/editar-compra')} />
      </View>
      <View style={estilos.botao}>
        <Button title="Contas Fixas" onPress={() => router.push('/contas-fixas')} />
      </View>
      <View style={estilos.botao}>
        <Button title="Gestão de Gastos" onPress={() => router.push('/gestao-gastos')} />
      </View>
      <View style={estilos.botao}>
        <Button title="Favores e Serviços" onPress={() => router.push('/favores-servicos')} />
      </View>
      <View style={estilos.botaoSair}>
        <Button title="Sair" color="#d9534f" onPress={() => router.replace('/')} />
      </View>
    </View>
  );
}

const estilos = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: '#f2f2f2',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  botao: {
    width: '60%',
    marginBottom: 10,
  },
  botaoSair: {
    width: '40%',
    marginTop: 30,
  },
});
