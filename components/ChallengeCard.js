import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors, radii } from '../theme';

const ChallengeCard = ({ eyebrow, title, description, meta, onPress }) => {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        pressed ? styles.cardPressed : null,
      ]}>
      <Text style={styles.eyebrow}>{eyebrow}</Text>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.description}>{description}</Text>
      <View style={styles.metaRow}>
        {meta.map((item) => (
          <View key={item} style={styles.metaChip}>
            <Text style={styles.metaText}>{item}</Text>
          </View>
        ))}
      </View>
      <Text style={styles.cta}>Open exercise</Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: radii.lg,
    backgroundColor: '#FFFFFF',
    padding: 20,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: colors.border,
    shadowColor: '#000000',
    shadowOpacity: 0.06,
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowRadius: 20,
    elevation: 2,
  },
  cardPressed: {
    transform: [{ scale: 0.99 }],
    backgroundColor: '#FFF8F3',
  },
  eyebrow: {
    color: colors.primary,
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  title: {
    marginTop: 8,
    color: colors.text,
    fontSize: 22,
    fontWeight: '800',
  },
  description: {
    marginTop: 8,
    color: colors.textMuted,
    fontSize: 15,
    lineHeight: 22,
  },
  metaRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 14,
  },
  metaChip: {
    borderRadius: radii.pill,
    backgroundColor: colors.surfaceMuted,
    marginRight: 8,
    marginBottom: 8,
    paddingHorizontal: 12,
    paddingVertical: 7,
  },
  metaText: {
    color: colors.accent,
    fontSize: 12,
    fontWeight: '700',
  },
  cta: {
    marginTop: 8,
    color: colors.accent,
    fontSize: 14,
    fontWeight: '700',
  },
});

export default ChallengeCard;
