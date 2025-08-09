import { RepositoryItem } from '@/components/RepositoryItem';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { useColorScheme } from '@/hooks/useColorScheme';
import { useThemeColor } from '@/hooks/useThemeColor';
import { githubApi, GitHubRepository } from '@/services/githubApi';
import { LinearGradient } from 'expo-linear-gradient';
import { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, Alert, FlatList, Platform, RefreshControl, StyleSheet } from 'react-native';
import Animated, {
    FadeInDown,
    FadeInUp,
    useAnimatedStyle,
    useSharedValue,
    withRepeat,
    withSequence,
    withSpring,
} from 'react-native-reanimated';

export function RepositoryList() {
  const [repositories, setRepositories] = useState<GitHubRepository[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const colorScheme = useColorScheme();
  const backgroundColor = useThemeColor({}, 'background');
  const textColor = useThemeColor({}, 'text');
  const isDark = colorScheme === 'dark';

  const loadingRotation = useSharedValue(0);

  const animatedLoadingStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${loadingRotation.value}deg` }],
  }));

  useEffect(() => {
    loadingRotation.value = withRepeat(
      withSequence(
        withSpring(360, { duration: 1000 }),
        withSpring(0, { duration: 0 })
      ),
      -1,
      false
    );
  }, []);

  const fetchRepositories = useCallback(async (page: number = 1, isRefresh: boolean = false) => {
    try {
      setError(null);
      const response = await githubApi.searchRepositories(page);
      
      if (isRefresh) {
        setRepositories(response.items);
        setCurrentPage(1);
      } else {
        setRepositories(prev => page === 1 ? response.items : [...prev, ...response.items]);
      }
      
      // Check if there are more pages (GitHub API returns max 1000 results)
      const totalPages = Math.ceil(Math.min(response.total_count, 1000) / 30);
      setHasMore(page < totalPages);
      
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch repositories';
      setError(errorMessage);
      Alert.alert('Error', errorMessage);
    }
  }, []);

  const loadInitialData = useCallback(async () => {
    setLoading(true);
    await fetchRepositories(1);
    setLoading(false);
  }, [fetchRepositories]);

  const handleRefresh = useCallback(async () => {
    setRefreshing(true);
    await fetchRepositories(1, true);
    setRefreshing(false);
  }, [fetchRepositories]);

  const handleLoadMore = useCallback(async () => {
    if (loadingMore || !hasMore) return;
    
    setLoadingMore(true);
    const nextPage = currentPage + 1;
    await fetchRepositories(nextPage);
    setCurrentPage(nextPage);
    setLoadingMore(false);
  }, [loadingMore, hasMore, currentPage, fetchRepositories]);

  useEffect(() => {
    loadInitialData();
  }, [loadInitialData]);

  const renderItem = ({ item, index }: { item: GitHubRepository; index: number }) => (
    <RepositoryItem repository={item} index={index} />
  );

  const renderFooter = () => {
    if (!loadingMore) return null;
    return (
      <Animated.View 
        entering={FadeInUp.springify()}
        style={styles.footer}>
        <LinearGradient
          colors={isDark 
            ? ['rgba(255,255,255,0.1)', 'rgba(255,255,255,0.05)'] 
            : ['rgba(255,255,255,0.9)', 'rgba(255,255,255,0.7)']
          }
          style={styles.footerGradient}>
          <Animated.View style={animatedLoadingStyle}>
            <ActivityIndicator size="small" color="#4A90E2" />
          </Animated.View>
          <ThemedText style={styles.footerText}>Loading more repositories...</ThemedText>
        </LinearGradient>
      </Animated.View>
    );
  };

  const renderEmpty = () => {
    if (loading) return null;
    return (
      <Animated.View 
        entering={FadeInDown.delay(500).springify()}
        style={styles.emptyContainer}>
        <LinearGradient
          colors={isDark 
            ? ['rgba(255,255,255,0.1)', 'rgba(255,255,255,0.05)'] 
            : ['rgba(255,255,255,0.9)', 'rgba(255,255,255,0.7)']
          }
          style={styles.emptyGradient}>
          <ThemedText style={styles.emptyText}>
            {error ? '😔 Failed to load repositories' : '🔍 No repositories found'}
          </ThemedText>
        </LinearGradient>
      </Animated.View>
    );
  };

  if (loading) {
    return (
      <ThemedView style={[styles.loadingContainer, { backgroundColor: 'transparent' }]}>
        <Animated.View 
          entering={FadeInDown.delay(300).springify()}
          style={styles.loadingContent}>
          <LinearGradient
            colors={isDark 
              ? ['rgba(255,255,255,0.15)', 'rgba(255,255,255,0.1)'] 
              : ['rgba(255,255,255,0.95)', 'rgba(255,255,255,0.8)']
            }
            style={styles.loadingGradient}>
            <Animated.View style={animatedLoadingStyle}>
              <ActivityIndicator size="large" color="#4A90E2" />
            </Animated.View>
            <ThemedText style={styles.loadingText}>
              🚀 Loading GitHub repositories...
            </ThemedText>
          </LinearGradient>
        </Animated.View>
      </ThemedView>
    );
  }

  return (
    <ThemedView style={[styles.container, { backgroundColor }]}>
      <FlatList
        data={repositories}
        renderItem={renderItem}
        keyExtractor={(item) => item.id.toString()}
        onEndReached={handleLoadMore}
        onEndReachedThreshold={0.1}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />
        }
        ListFooterComponent={renderFooter}
        ListEmptyComponent={renderEmpty}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={repositories.length === 0 ? styles.emptyList : undefined}
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  loadingContent: {
    alignItems: 'center',
    borderRadius: 20,
    overflow: 'hidden',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: {
          width: 0,
          height: 10,
        },
        shadowOpacity: 0.3,
        shadowRadius: 20,
      },
      android: {
        elevation: 15,
      },
      web: {
        boxShadow: '0 10px 20px rgba(0,0,0,0.3)',
      },
    }),
  },
  loadingGradient: {
    paddingHorizontal: 30,
    paddingVertical: 25,
    alignItems: 'center',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  loadingText: {
    marginTop: 20,
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'center',
  },
  footer: {
    marginHorizontal: 20,
    marginVertical: 15,
    borderRadius: 15,
    overflow: 'hidden',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: {
          width: 0,
          height: 5,
        },
        shadowOpacity: 0.2,
        shadowRadius: 10,
      },
      android: {
        elevation: 8,
      },
      web: {
        boxShadow: '0 5px 10px rgba(0,0,0,0.2)',
      },
    }),
  },
  footerGradient: {
    paddingHorizontal: 20,
    paddingVertical: 15,
    alignItems: 'center',
    borderRadius: 15,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  footerText: {
    marginTop: 10,
    fontSize: 14,
    fontWeight: '500',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  emptyGradient: {
    paddingHorizontal: 30,
    paddingVertical: 25,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  emptyText: {
    fontSize: 18,
    textAlign: 'center',
    fontWeight: '600',
  },
  emptyList: {
    flexGrow: 1,
  },
});
