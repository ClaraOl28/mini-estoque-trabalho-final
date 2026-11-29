import { StyleSheet } from 'react-native';
import { colors } from '../../global/theme';

export const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 24 },
  titulo: { fontSize: 28, fontWeight: 'bold', marginBottom: 24 },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
  },
  erro: { color: '#dc2626', marginBottom: 12 },
  botao: {
    backgroundColor: colors.primary,
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  textoBotao: { color: '#fff', fontWeight: 'bold' },
});
