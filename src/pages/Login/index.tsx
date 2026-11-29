import React, { useState } from 'react';
import { View, Text } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import Input from '../../components/Input';
import Button from '../../components/Button';
import type { RootStackParamList } from '../../routes';
import { styles } from './styles';

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'Login'>;

export default function Login() {
  const navigation = useNavigation<NavigationProp>();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [loginError, setLoginError] = useState('');
  const [loading, setLoading] = useState(false);

  function handleLogin() {
    setLoginError('');
    const emailMissing = email.trim() === '';
    const passwordMissing = password.trim() === '';
    setEmailError(emailMissing ? 'Informe o e-mail' : '');
    setPasswordError(passwordMissing ? 'Informe a senha' : '');
    if (emailMissing || passwordMissing) {
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      const validEmail = email.trim().toLowerCase() === 'admin@estoque.com';
      const validPassword = password === '123456';
      if (validEmail && validPassword) {
        navigation.replace('BottomRoutes');
      } else {
        setLoginError('E-mail ou senha inválidos');
      }
    }, 1500);
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Mini Estoque</Text>
      <Text style={styles.subtitle}>Entre para gerenciar seus produtos</Text>

      <Input
        label="E-mail"
        placeholder="admin@estoque.com"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
        error={emailError}
      />
      <Input
        label="Senha"
        placeholder="Sua senha"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        error={passwordError}
      />

      {loginError ? <Text style={styles.loginError}>{loginError}</Text> : null}

      <Button title="Entrar" onPress={handleLogin} loading={loading} />
    </View>
  );
}
