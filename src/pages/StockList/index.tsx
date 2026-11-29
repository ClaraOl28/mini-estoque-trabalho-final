import React from 'react';
import { View, Text, FlatList } from 'react-native';
import { useProducts } from '../../context/ProductContext';
import { styles } from './styles';

const LOW_STOCK_LIMIT = 5;

export default function StockList() {
  const { products } = useProducts();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Controle de estoque</Text>

      <FlatList
        data={products}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <Text style={styles.empty}>Nenhum produto cadastrado ainda.</Text>
        }
        renderItem={({ item }) => {
          const isLow = item.quantity <= LOW_STOCK_LIMIT;
          return (
            <View style={[styles.card, isLow ? styles.cardLow : null]}>
              <View style={styles.info}>
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.price}>
                  R$ {item.price.toFixed(2).replace('.', ',')}
                </Text>
              </View>
              <View style={styles.right}>
                <Text style={styles.quantity}>{item.quantity} un.</Text>
                <Text
                  style={[styles.status, isLow ? styles.statusLow : styles.statusOk]}
                >
                  {isLow ? 'Estoque baixo' : 'Estoque ok'}
                </Text>
              </View>
            </View>
          );
        }}
      />
    </View>
  );
}
