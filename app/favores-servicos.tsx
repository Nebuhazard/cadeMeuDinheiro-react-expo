import { useRouter } from 'expo-router';
import { useContext } from 'react';
import { Button, FlatList, StyleSheet, Text, View } from 'react-native';
import { AppContext } from './_layout';

export default function TelaFavoresServicos() {
  const { servicos } = useContext(AppContext);
  const router = useRouter();

  return (
    <View style={estilos.tela}>
      <Text style={estilos.titulo}>Favores e Serviços</Text>
      <FlatList
        data={servicos}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => (
          <Text style={estilos.item}>{item.descricao}: R$ {item.recebido.toFixed(2)} / R$ {item.gasto.toFixed(2)}</Text>
        )}
      />
      <Button title="Voltar" onPress={() => router.back()} />
    </View>
  );
}

const estilos = StyleSheet.create({
  tela: { flex: 1, backgroundColor: '#fff', padding: 20 },
  titulo: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  item: { fontSize: 18, marginBottom: 10 },
});
