import { View, Text, StyleSheet } from 'react-native';
import { COLORS, RADII, SHADOW } from '@/constants/theme';

interface Props {
  message: string;
}

export default function EmptyState({ message }: Props) {
  return (
    <View style={styles.container}>
      <View style={styles.iconWrap}>
        <Text style={styles.icon}>◎</Text>
      </View>
      <Text style={styles.text}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  iconWrap: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: COLORS.accentSoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
    ...SHADOW,
  },
  icon: { color: COLORS.accentInk, fontSize: 24, fontWeight: '800' },
  text: { fontSize: 15, color: COLORS.muted, textAlign: 'center', lineHeight: 22, maxWidth: 320 },
});
