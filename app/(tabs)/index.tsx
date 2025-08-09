import { LinearGradient } from 'expo-linear-gradient';
import { Platform, StyleSheet } from 'react-native';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

import { RepositoryList } from '@/components/RepositoryList';
import { ThemedView } from '@/components/ThemedView';
import { IconSymbol } from '@/components/ui/IconSymbol';
import { useColorScheme } from '@/hooks/useColorScheme';

export default function HomeScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const gradientColors = isDark 
    ? ['#1a1a2e', '#16213e', '#0f3460'] 
    : ['#667eea', '#764ba2', '#f093fb'];

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={gradientColors}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradientBackground}>
        
        {/* Header */}
        <Animated.View 
          entering={FadeInUp.delay(200).springify()}
          style={styles.headerContainer}>
          <ThemedView style={[styles.header, { backgroundColor: 'rgba(255,255,255,0.1)' }]}>
            <ThemedView style={styles.titleContainer}>
              <Animated.View entering={FadeInUp.delay(400).springify()}>
                <IconSymbol name="star.fill" size={28} color="#FFD700" />
              </Animated.View>
              <Animated.Text 
                entering={FadeInUp.delay(600).springify()}
                style={[styles.title, { color: '#FFFFFF' }]}>
                GitHub Trending
              </Animated.Text>
            </ThemedView>
            <Animated.Text 
              entering={FadeInUp.delay(800).springify()}
              style={[styles.subtitle, { color: 'rgba(255,255,255,0.8)' }]}>
              ✨ Most starred repositories from the last 10 days
            </Animated.Text>
          </ThemedView>
        </Animated.View>

        {/* Repository List */}
        <Animated.View 
          entering={FadeInDown.delay(1000).springify()}
          style={styles.listContainer}>
          <RepositoryList />
        </Animated.View>
        
      </LinearGradient>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  gradientBackground: {
    flex: 1,
  },
  headerContainer: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 10,
  },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 20,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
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
        elevation: 10,
      },
      web: {
        boxShadow: '0 10px 20px rgba(0,0,0,0.3)',
      },
    }),
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 8,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 16,
    fontWeight: '500',
    lineHeight: 22,
  },
  listContainer: {
    flex: 1,
    marginTop: 10,
  },
});
