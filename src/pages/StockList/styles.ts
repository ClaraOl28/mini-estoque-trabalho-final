import { StyleSheet } from 'react-native';
import { colors } from '../../global/theme';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    paddingHorizontal: 24,
    paddingTop: 56,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 16,
  },
  list: { paddingBottom: 24 },
  empty: {
    textAlign: 'center',
    color: colors.text,
    marginTop: 32,
  },
  card: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    padding: 14,
    marginBottom: 10,
  },
  cardLow: { borderColor: colors.danger },
  info: { flex: 1 },
  right: { alignItems: 'flex-end' },
  name: { fontSize: 16, fontWeight: '600', color: colors.text },
  price: { fontSize: 14, color: colors.text, marginTop: 2 },
  quantity: { fontSize: 16, fontWeight: 'bold', color: colors.text },
  status: { fontSize: 12, fontWeight: '600', marginTop: 4 },
  statusLow: { color: colors.danger },
  statusOk: { color: colors.success },
});
