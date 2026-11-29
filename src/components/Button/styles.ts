import { StyleSheet } from 'react-native';
import { colors } from '../../global/theme';

export const styles = StyleSheet.create({
  button: {
    backgroundColor: colors.primary,
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: { color: colors.white, fontSize: 16, fontWeight: '600' },
});
