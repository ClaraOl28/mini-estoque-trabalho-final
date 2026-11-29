import React, { useState } from 'react';
import { ScrollView, Text, Alert } from 'react-native';
import Input from '../../components/Input';
import Button from '../../components/Button';
import { useProducts } from '../../context/ProductContext';
import { styles } from './styles';

export default function Register() {
  const { addProduct } = useProducts();
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [quantity, setQuantity] = useState('');
  const [nameError, setNameError] = useState('');
  const [priceError, setPriceError] = useState('');
  const [quantityError, setQuantityError] = useState('');

  function handleRegister() {
    const priceNumber = Number(price.replace(',', '.'));
    const quantityNumber = Number(quantity);

    const nameInvalid = name.trim() === '';
    const priceInvalid = isNaN(priceNumber) || priceNumber <= 0;
    const quantityInvalid =
      isNaN(quantityNumber) || quantityNumber <= 0 || !Number.isInteger(quantityNumber);

    setNameError(nameInvalid ? 'Informe o nome do produto' : '');
    setPriceError(priceInvalid ? 'Informe um preço maior que zero' : '');
    setQuantityError(
      quantityInvalid ? 'Informe uma quantidade inteira maior que zero' : ''
    );

    if (nameInvalid || priceInvalid || quantityInvalid) {
      return;
    }

    addProduct(name.trim(), priceNumber, quantityNumber);
    setName('');
    setPrice('');
    setQuantity('');
    Alert.alert('Pronto', 'Produto cadastrado com sucesso');
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={styles.title}>Cadastro de produtos</Text>

      <Input
        label="Nome do produto"
        placeholder="Ex: Caneta azul"
        value={name}
        onChangeText={setName}
        error={nameError}
      />
      <Input
        label="Preço"
        placeholder="Ex: 12,50"
        value={price}
        onChangeText={setPrice}
        keyboardType="decimal-pad"
        error={priceError}
      />
      <Input
        label="Quantidade inicial"
        placeholder="Ex: 20"
        value={quantity}
        onChangeText={setQuantity}
        keyboardType="number-pad"
        error={quantityError}
      />

      <Button title="Cadastrar" onPress={handleRegister} />
    </ScrollView>
  );
}
