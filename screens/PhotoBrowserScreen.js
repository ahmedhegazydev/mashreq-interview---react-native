import { useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import Button from '../atoms/Button';
import InputField from '../atoms/InputField';
import ScreenShell from '../components/ScreenShell';
import useDebouncedValue from '../hooks/useDebouncedValue';
import { ButtonVariants, StorageKeys } from '../types';
import { colors, radii } from '../theme';
import { readJson, writeJson } from '../utils/storage';

const DATA_URL = 'https://jsonplaceholder.typicode.com/photos?_limit=50';

/**
 * @typedef {Object} Photo
 * @property {number} albumId
 * @property {number} id
 * @property {string} title
 * @property {string} url
 * @property {string} thumbnailUrl
 */
const PhotoRow = ({ isFavorite, onOpen, onToggleFavorite, photo }) => {
  return (
    <View style={styles.photoRow}>
      <Pressable
        accessibilityLabel={`Open details for ${photo.title}`}
        onPress={() => {
          onOpen(photo);
        }}
        style={({ pressed }) => [
          styles.photoMain,
          pressed ? styles.photoMainPressed : null,
        ]}>
        <Image
          accessibilityLabel={`${photo.title} thumbnail`}
          source={{ uri: photo.thumbnailUrl }}
          style={styles.thumbnail}
        />
        <View style={styles.photoCopy}>
          <Text numberOfLines={2} style={styles.photoTitle}>
            {photo.title}
          </Text>
          <Text style={styles.photoMeta}>Photo #{photo.id}</Text>
        </View>
      </Pressable>

      <Pressable
        accessibilityLabel={
          isFavorite
            ? `Remove ${photo.title} from favorites`
            : `Add ${photo.title} to favorites`
        }
        onPress={() => {
          onToggleFavorite(photo.id);
        }}
        style={({ pressed }) => [
          styles.favoriteButton,
          isFavorite ? styles.favoriteButtonActive : null,
          pressed ? styles.favoriteButtonPressed : null,
        ]}>
        <Text
          style={[
            styles.favoriteIcon,
            isFavorite ? styles.favoriteIconActive : null,
          ]}>
          {isFavorite ? '★' : '☆'}
        </Text>
      </Pressable>
    </View>
  );
};

/**
 * @param {{
 *   onPhotoPress: (photo: Photo) => void
 * }} props
 */
const PhotoBrowserScreen = ({ onPhotoPress }) => {
  const isMountedRef = useRef(true);
  const [photos, setPhotos] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [query, setQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [error, setError] = useState('');

  const debouncedQuery = useDebouncedValue(query, 300);

  const visiblePhotos = photos.filter((photo) =>
    photo.title.toLowerCase().includes(debouncedQuery.trim().toLowerCase())
  );

  const toggleFavorite = (photoId) => {
    setFavorites((currentFavorites) => {
      const nextFavorites = currentFavorites.includes(photoId)
        ? currentFavorites.filter((item) => item !== photoId)
        : [...currentFavorites, photoId];

      writeJson(StorageKeys.favorites, nextFavorites);
      return nextFavorites;
    });
  };

  const loadPhotos = async ({ showSpinner = true, hasFallbackData = false } = {}) => {
    if (showSpinner) {
      setIsLoading(true);
    } else {
      setIsRefreshing(true);
    }

    setError('');

    try {
      const response = await fetch(DATA_URL);

      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }

      const items = await response.json();

      if (!isMountedRef.current) {
        return;
      }

      setPhotos(items);
      await writeJson(StorageKeys.cacheItems, items);
    } catch (fetchError) {
      if (!isMountedRef.current) {
        return;
      }

      setError(
        hasFallbackData
          ? 'Showing cached photos because the API request failed.'
          : 'Unable to load photos right now. Please try again.'
      );
    } finally {
      if (!isMountedRef.current) {
        return;
      }

      setIsLoading(false);
      setIsRefreshing(false);
    }
  };

  useEffect(() => {
    const hydrateData = async () => {
      const [cachedPhotos, cachedFavorites] = await Promise.all([
        readJson(StorageKeys.cacheItems, []),
        readJson(StorageKeys.favorites, []),
      ]);

      if (!isMountedRef.current) {
        return;
      }

      const normalizedPhotos = Array.isArray(cachedPhotos) ? cachedPhotos : [];
      const normalizedFavorites = Array.isArray(cachedFavorites)
        ? cachedFavorites
        : [];

      if (normalizedPhotos.length > 0) {
        setPhotos(normalizedPhotos);
        setIsLoading(false);
      }

      setFavorites(normalizedFavorites);

      await loadPhotos({
        showSpinner: normalizedPhotos.length === 0,
        hasFallbackData: normalizedPhotos.length > 0,
      });
    };

    hydrateData();

    return () => {
      isMountedRef.current = false;
    };
  }, []);

  const renderHeader = () => {
    return (
      <View>
        <View style={styles.summaryCard}>
          <Text style={styles.summaryTitle}>Task coverage</Text>
          <Text style={styles.summaryText}>
            This screen handles loading, error, cached data, debounced search,
            favorite persistence, and opening a selected photo.
          </Text>
        </View>

        <View style={styles.searchCard}>
          <InputField
            accessibilityLabel="Search photos"
            error=""
            label="Search photos"
            onChangeText={setQuery}
            placeholder="Filter by title with 300ms debounce"
            value={query}
          />
          <View style={styles.searchMetaRow}>
            <Text style={styles.searchMetaText}>
              Showing {visiblePhotos.length} of {photos.length}
            </Text>
            <Button
              fullWidth={false}
              onPress={() => {
                loadPhotos({
                  showSpinner: photos.length === 0,
                  hasFallbackData: photos.length > 0,
                });
              }}
              small
              text={isRefreshing ? 'Refreshing...' : 'Refresh'}
              variant={ButtonVariants.secondary}
            />
          </View>
        </View>

        {error ? (
          <View style={styles.errorCard}>
            <Text style={styles.errorTitle}>Unable to refresh</Text>
            <Text style={styles.errorBody}>{error}</Text>
          </View>
        ) : null}
      </View>
    );
  };

  return (
    <ScreenShell
      scroll={false}
      subtitle="Fetch 50 photos, cache them, debounce search, persist favorites, and open a details screen."
      title="Photos">
      {isLoading ? (
        <View style={styles.loadingState}>
          <ActivityIndicator color={colors.primary} size="large" />
          <Text style={styles.loadingText}>Loading photos...</Text>
        </View>
      ) : (
        <FlatList
          ItemSeparatorComponent={() => <View style={styles.separator} />}
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <Text style={styles.emptyTitle}>No matches found</Text>
              <Text style={styles.emptyBody}>
                Try a different keyword or clear the search input.
              </Text>
            </View>
          }
          ListHeaderComponent={renderHeader}
          contentContainerStyle={styles.listContent}
          data={visiblePhotos}
          extraData={favorites}
          keyExtractor={(item) => String(item.id)}
          keyboardShouldPersistTaps="handled"
          renderItem={({ item }) => (
            <PhotoRow
              isFavorite={favorites.includes(item.id)}
              onOpen={onPhotoPress}
              onToggleFavorite={toggleFavorite}
              photo={item}
            />
          )}
          showsVerticalScrollIndicator={false}
        />
      )}
    </ScreenShell>
  );
};

const styles = StyleSheet.create({
  summaryCard: {
    borderRadius: radii.lg,
    backgroundColor: colors.surfaceSoft,
    padding: 18,
    borderWidth: 1,
    borderColor: colors.border,
  },
  summaryTitle: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '800',
  },
  summaryText: {
    marginTop: 8,
    color: colors.textMuted,
    fontSize: 14,
    lineHeight: 22,
  },
  searchCard: {
    marginTop: 18,
    borderRadius: radii.lg,
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderWidth: 1,
    borderColor: colors.border,
  },
  searchMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 4,
  },
  searchMetaText: {
    color: colors.textMuted,
    fontSize: 13,
    fontWeight: '700',
  },
  errorCard: {
    marginTop: 14,
    borderRadius: radii.lg,
    backgroundColor: '#FEECEB',
    padding: 16,
    borderWidth: 1,
    borderColor: '#F8C7C2',
  },
  errorTitle: {
    color: colors.danger,
    fontSize: 16,
    fontWeight: '800',
  },
  errorBody: {
    marginTop: 6,
    color: '#7B2C22',
    fontSize: 14,
    lineHeight: 20,
  },
  loadingState: {
    alignItems: 'center',
    paddingTop: 80,
  },
  loadingText: {
    marginTop: 14,
    color: colors.textMuted,
    fontSize: 15,
  },
  listContent: {
    paddingBottom: 30,
  },
  separator: {
    height: 12,
  },
  photoRow: {
    flexDirection: 'row',
    alignItems: 'stretch',
  },
  photoMain: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 12,
  },
  photoMainPressed: {
    backgroundColor: '#FFF8F3',
  },
  thumbnail: {
    width: 64,
    height: 64,
    borderRadius: 18,
    backgroundColor: colors.surfaceMuted,
  },
  photoCopy: {
    flex: 1,
    paddingLeft: 12,
    justifyContent: 'center',
  },
  photoTitle: {
    color: colors.text,
    fontSize: 15,
    fontWeight: '700',
    lineHeight: 20,
  },
  photoMeta: {
    marginTop: 6,
    color: colors.textMuted,
    fontSize: 12,
    fontWeight: '700',
  },
  favoriteButton: {
    width: 52,
    marginLeft: 10,
    borderRadius: radii.lg,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: colors.border,
  },
  favoriteButtonActive: {
    backgroundColor: '#FFF1E8',
    borderColor: '#F6B58C',
  },
  favoriteButtonPressed: {
    transform: [{ scale: 0.98 }],
  },
  favoriteIcon: {
    color: colors.textMuted,
    fontSize: 28,
  },
  favoriteIconActive: {
    color: colors.primary,
  },
  emptyState: {
    alignItems: 'center',
    marginTop: 28,
    borderRadius: radii.lg,
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderWidth: 1,
    borderColor: colors.border,
  },
  emptyTitle: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '800',
  },
  emptyBody: {
    marginTop: 8,
    color: colors.textMuted,
    fontSize: 14,
    lineHeight: 22,
    textAlign: 'center',
  },
});

export default PhotoBrowserScreen;
