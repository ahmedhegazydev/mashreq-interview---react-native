import { Image, StyleSheet, Text, View } from 'react-native';

import Button from '../atoms/Button';
import ScreenShell from '../components/ScreenShell';
import { ButtonVariants } from '../types';
import { colors, radii } from '../theme';

/**
 * @typedef {Object} Photo
 * @property {number} albumId
 * @property {number} id
 * @property {string} title
 * @property {string} url
 * @property {string} thumbnailUrl
 */

/**
 * @param {{
 *   onBack: () => void,
 *   photo: Photo | null
 * }} props
 */
const PhotoDetailsScreen = ({ onBack, photo }) => {
  if (!photo) {
    return (
      <ScreenShell
        onBack={onBack}
        subtitle="Select a photo from the list first."
        title="Details">
        <View style={styles.emptyState}>
          <Text style={styles.emptyTitle}>No photo selected</Text>
          <Text style={styles.emptyBody}>
            Go back to the list and tap an item to open its details screen.
          </Text>
          <View style={styles.emptyAction}>
            <Button onPress={onBack} text="Back to photos" />
          </View>
        </View>
      </ScreenShell>
    );
  }

  return (
    <ScreenShell
      onBack={onBack}
      subtitle="Shows the selected photo and a couple of useful fields."
      title="Details">
      <View style={styles.heroCard}>
        <Image
          accessibilityLabel={photo.title}
          source={{ uri: photo.url }}
          style={styles.heroImage}
        />
      </View>

      <View style={styles.detailsCard}>
        <Text style={styles.photoTitle}>{photo.title}</Text>
        <View style={styles.metaGrid}>
          <View style={styles.metaBox}>
            <Text style={styles.metaLabel}>Photo ID</Text>
            <Text style={styles.metaValue}>{photo.id}</Text>
          </View>
          <View style={styles.metaBox}>
            <Text style={styles.metaLabel}>Album ID</Text>
            <Text style={styles.metaValue}>{photo.albumId}</Text>
          </View>
        </View>
      </View>

      <View style={styles.footerAction}>
        <Button onPress={onBack} text="Back to list" variant={ButtonVariants.secondary} />
      </View>
    </ScreenShell>
  );
};

const styles = StyleSheet.create({
  heroCard: {
    borderRadius: radii.lg,
    backgroundColor: '#FFFFFF',
    padding: 12,
    borderWidth: 1,
    borderColor: colors.border,
  },
  heroImage: {
    width: '100%',
    aspectRatio: 1,
    borderRadius: 18,
    backgroundColor: colors.surfaceMuted,
  },
  detailsCard: {
    marginTop: 18,
    borderRadius: radii.lg,
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderWidth: 1,
    borderColor: colors.border,
  },
  photoTitle: {
    color: colors.text,
    fontSize: 24,
    fontWeight: '900',
    lineHeight: 32,
  },
  metaGrid: {
    flexDirection: 'row',
    marginTop: 18,
  },
  metaBox: {
    flex: 1,
    borderRadius: radii.md,
    backgroundColor: colors.surfaceSoft,
    padding: 16,
    marginRight: 10,
  },
  metaLabel: {
    color: colors.textMuted,
    fontSize: 12,
    fontWeight: '800',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  metaValue: {
    marginTop: 8,
    color: colors.text,
    fontSize: 24,
    fontWeight: '900',
  },
  footerAction: {
    marginTop: 18,
  },
  emptyState: {
    borderRadius: radii.lg,
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderWidth: 1,
    borderColor: colors.border,
  },
  emptyTitle: {
    color: colors.text,
    fontSize: 22,
    fontWeight: '900',
  },
  emptyBody: {
    marginTop: 10,
    color: colors.textMuted,
    fontSize: 15,
    lineHeight: 22,
  },
  emptyAction: {
    marginTop: 18,
  },
});

export default PhotoDetailsScreen;
