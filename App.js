import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, FlatList, SectionList } from 'react-native';

export default function App() {

  const produtos = [
    { id: '1', nome: 'Monitor' },
    { id: '2', nome: 'Teclado' },
    { id: '3', nome: 'Mouse' },
    { id: '4', nome: 'Placa mãe' },
    { id: '5', nome: 'Microfone' },
  ];

  const pratos = [
    {
      title: 'Entrada',
      data: ['pão', 'pastel', 'Batata frita'],
    },
    {
      title: 'Prato principal',
      data: ['Strogonoff', 'Frango Grelhado', 'Sobrecoxa de Frango'],
    },
    {
      title: 'Bebida',
      data: ['Mate', 'Água de coco', 'Coca-Cola'],
    },
    {
      title: 'Sobremesa',
      data: ['Petit Gateau', 'Sorvete'],
    },
  ];

  return (
    <View style={styles.container}>

      <FlatList
        data={produtos}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Text>
            {item.id} - {item.nome}
          </Text>
        )}
      />

      <SectionList
        sections={pratos}
        keyExtractor={(item, index) => item + index}
        renderItem={({ item }) => (
          <View>
            <Text>{item}</Text>
          </View>
        )}
        renderSectionHeader={({ section }) => (
          <Text style={{ background: 'blue', fontSize: 16 }}>
            {section.title}
          </Text>
        )}
      />

      <StatusBar style="auto" />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 2,
    backgroundColor: '#fff',
    paddingTop: 50,
    paddingHorizontal: 20,
  },
});