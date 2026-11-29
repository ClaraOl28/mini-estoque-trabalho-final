import React, { useState } from 'react';
import { ScrollView, View, Text, TouchableOpacity, Alert } from 'react-native';
import Input from '../../components/Input';
import Button from '../../components/Button';
import { useProducts } from '../../context/ProductContext';
import { styles } from './styles';

interface Withdrawal {
  id: string;
  name: string;
  amount: number;
}

export default function StockOut() {
  const { products, removeStock } = useProducts();
  const [search, setSearch] = useState('');
  const [selectedId, setSelectedId] = useState('');
  const [open, setOpen] = useState(false);
  const [amount, setAmount] = useState('');
  const [productError, setProductError] = useState('');
  const [amountError, setAmountError] = useState('');
  const [history, setHistory] = useState<Withdrawal[]>([]);

  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(search.trim().toLowerCase())
  );
  const selected = products.find((p) => p.id === selectedId);

  function handleSelect(id: string) {
    setSelectedId(id);
    setOpen(false);
    setProductError('');
  }

  function handleWithdraw() {
    setProductError('');
    setAmountError('');

    if (!selected) {
      setProductError('Selecione um produto');
      return;
    }

    const amountNumber = Number(amount);
    if (isNaN(amountNumber) || amountNumber <= 0 || !Number.isInteger(amountNumber)) {
      setAmountError('Informe uma quantidade inteira maior que zero');
      return;
    }
    if (amountNumber > selected.quantity) {
      setAmountError('Maior que o saldo disponível (' + selected.quantity + ')');
      return;
    }

    const done = removeStock(selected.id, amountNumber);
    if (done) {
      setHistory((current) => [
        { id: String(Date.now()), name: selected.name, amount: amountNumber },
        ...current,
      ]);
      setAmount('');
      Alert.alert('Pronto', 'Baixa registrada');
    }
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={styles.title}>Saída de produtos</Text>

      <Input
        label="Buscar produto"
        placeholder="Digite o nome"
        value={search}
        onChangeText={setSearch}
      />

      <Text style={styles.label}>Produto</Text>
      <TouchableOpacity
        style={[styles.select, productError ? styles.selectError : null]}
        onPress={() => setOpen(!open)}
        activeOpacity={0.8}
      >
        <Text style={styles.selectText}>
          {selected
            ? selected.name + ' (saldo: ' + selected.quantity + ')'
            : 'Selecione um produto'}
        </Text>
        <Text style={styles.arrow}>{open ? '▲' : '▼'}</Text>
      </TouchableOpacity>
      {productError ? <Text style={styles.error}>{productError}</Text> : null}

      {open ? (
        <View style={styles.dropdown}>
          {filtered.length === 0 ? (
            <Text style={styles.empty}>Nenhum produto encontrado</Text>
          ) : (
            filtered.map((item) => (
              <TouchableOpacity
                key={item.id}
                style={styles.option}
                onPress={() => handleSelect(item.id)}
              >
                <Text style={styles.optionText}>
                  {item.name} (saldo: {item.quantity})
                </Text>
              </TouchableOpacity>
            ))
          )}
        </View>
      ) : null}

      <View style={styles.spacer} />

      <Input
        label="Quantidade de saída"
        placeholder="Ex: 3"
        value={amount}
        onChangeText={setAmount}
        keyboardType="number-pad"
        error={amountError}
      />

      <Button title="Registrar baixa" onPress={handleWithdraw} />

      <Text style={styles.subtitle}>Últimas baixas</Text>
      {history.length === 0 ? (
        <Text style={styles.empty}>Nenhuma baixa registrada ainda.</Text>
      ) : (
        history.map((h) => (
          <View key={h.id} style={styles.historyItem}>
            <Text style={styles.historyName}>{h.name}</Text>
            <Text style={styles.historyAmount}>- {h.amount} un.</Text>
          </View>
        ))
      )}
    </ScrollView>
  );
          }
