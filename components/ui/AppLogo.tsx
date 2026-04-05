import { View, Text, StyleSheet } from 'react-native';
import { Image } from 'expo-image';
import { COLORS } from '@/constants/theme';

type Props = {
  size?: number;
  showWordmark?: boolean;
};

export default function AppLogo({ size = 64, showWordmark = false }: Props) {
  return (
    <View style={[styles.row, showWordmark && styles.rowWithWordmark]}>
      <Image
        source={require('../../assets/logo.png')}
        style={{ width: size, height: size }}
        contentFit="contain"
        transition={200}
      />

      {showWordmark ? (
        <View style={styles.wordmarkBlock}>
          <Text style={styles.wordmarkTitle}>CampusEvents</Text>
          <Text style={styles.wordmarkSubtitle}>AI campus events</Text>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  rowWithWordmark: {
    flexDirection: 'row',
    gap: 14,
  },
  wordmarkBlock: {
    alignItems: 'flex-start',
  },
  wordmarkTitle: {
    color: COLORS.ink,
    fontSize: 18,
    fontWeight: '800',
    letterSpacing: 0.2,
  },
  wordmarkSubtitle: {
    color: COLORS.muted,
    fontSize: 12,
    marginTop: 2,
  },
});