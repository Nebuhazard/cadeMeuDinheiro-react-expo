// Importa o hook useRouter do Expo Router para navegar entre telas
import { useRouter } from 'expo-router';

// Importa componentes visuais do React Native
import { Button, StyleSheet, Text, View } from 'react-native';

// Componente principal da tela inicial
export default function TelaInicial() {
  // Hook para controlar a navegação entre as telas do app
  const navegador = useRouter();

  // Retorna o layout da tela
  return (
    <View style={estilos.tela}>
      {/* Título do aplicativo */}
      <Text style={estilos.titulo}>Cadê Meu Dinheiro!?</Text>

      {/* Botão que leva o usuário para a tela principal, substituindo a tela atual */}
      <Button
        title="Entrar"
        onPress={() => navegador.replace('/principal')}
      />
    </View>
  );
}

// Estilos da tela usando StyleSheet do React Native
const estilos = StyleSheet.create({
  // Estilo do contêiner principal da tela
  tela: {
    flex: 1, // Ocupa toda a tela
    backgroundColor: '#fff', // Cor de fundo branca
    alignItems: 'center', // Alinha os itens ao centro horizontalmente
    justifyContent: 'center', // Alinha os itens ao centro verticalmente
  },

  // Estilo do título do app
  titulo: {
    fontSize: 28, // Tamanho da fonte grande
    fontWeight: 'bold', // Negrito
    marginBottom: 20, // Espaçamento abaixo do título
  },
});
