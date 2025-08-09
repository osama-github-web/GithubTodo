import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { IconSymbol } from '@/components/ui/IconSymbol';
import { useColorScheme } from '@/hooks/useColorScheme';
import { GitHubRepository } from '@/services/githubApi';
import { BlurView } from 'expo-blur';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { Linking, Platform, StyleSheet, TouchableOpacity } from 'react-native';
import Animated, {
    FadeInDown,
    useAnimatedStyle,
    useSharedValue,
    withSpring,
    withTiming
} from 'react-native-reanimated';

interface RepositoryItemProps {
  repository: GitHubRepository;
  index: number;
}

const AnimatedTouchableOpacity = Animated.createAnimatedComponent(TouchableOpacity);

export function RepositoryItem({ repository, index }: RepositoryItemProps) {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  
  const scale = useSharedValue(1);
  const opacity = useSharedValue(1);

  const handlePress = () => {
    Linking.openURL(repository.html_url);
  };

  const handleOwnerPress = () => {
    Linking.openURL(repository.owner.html_url);
  };

  const handlePressIn = () => {
    scale.value = withSpring(0.95);
    opacity.value = withTiming(0.8);
  };

  const handlePressOut = () => {
    scale.value = withSpring(1);
    opacity.value = withTiming(1);
  };

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: opacity.value,
  }));

  const gradientColors = isDark
    ? ['rgba(255,255,255,0.1)', 'rgba(255,255,255,0.05)']
    : ['rgba(255,255,255,0.9)', 'rgba(255,255,255,0.7)'];

  return (
    <Animated.View
      entering={FadeInDown.delay(index * 100).springify()}
      style={styles.container}>
      
      <Animated.View style={animatedStyle}>
        <LinearGradient
          colors={gradientColors}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.gradientContainer}>
          
          <BlurView
            intensity={20}
            tint={isDark ? 'dark' : 'light'}
            style={styles.blurContainer}>
            
            <AnimatedTouchableOpacity 
              onPress={handlePress} 
              onPressIn={handlePressIn}
              onPressOut={handlePressOut}
              style={styles.touchable}>
              
              {/* Repository Header */}
              <ThemedView style={styles.header}>
                <ThemedText type="defaultSemiBold" style={styles.repositoryName}>
                  {repository.name}
                </ThemedText>
                <ThemedView style={styles.starsContainer}>
                  <LinearGradient
                    colors={['#FFD700', '#FFA500']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.starsGradient}>
                    <IconSymbol name="star.fill" size={16} color="#FFFFFF" />
                    <ThemedText style={[styles.starsText, { color: '#FFFFFF' }]}>
                      {repository.stargazers_count.toLocaleString()}
                    </ThemedText>
                  </LinearGradient>
                </ThemedView>
              </ThemedView>

              {/* Repository Description */}
              {repository.description && (
                <ThemedView>
                  <ThemedText style={styles.description} numberOfLines={2}>
                    {repository.description}
                  </ThemedText>
                </ThemedView>
              )}

              {/* Owner Info */}
              <ThemedView>
                <TouchableOpacity onPress={handleOwnerPress} style={styles.ownerContainer}>
                  <ThemedView style={styles.avatarContainer}>
                    <Image
                      source={{ uri: repository.owner.avatar_url }}
                      style={styles.avatar}
                      contentFit="cover"
                    />
                    <LinearGradient
                      colors={['rgba(255,255,255,0.3)', 'transparent']}
                      style={styles.avatarOverlay}
                    />
                  </ThemedView>
                  <ThemedText style={styles.ownerName}>
                    @{repository.owner.login}
                  </ThemedText>
                  <IconSymbol name="chevron.right" size={16} color="#666" />
                </TouchableOpacity>
              </ThemedView>
              
            </AnimatedTouchableOpacity>
          </BlurView>
        </LinearGradient>
      </Animated.View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 20,
    marginVertical: 10,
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
  gradientContainer: {
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  blurContainer: {
    borderRadius: 20,
    overflow: 'hidden',
  },
  touchable: {
    padding: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  repositoryName: {
    flex: 1,
    fontSize: 20,
    marginRight: 12,
    fontWeight: '700',
    lineHeight: 26,
  },
  starsContainer: {
    borderRadius: 20,
    overflow: 'hidden',
    ...Platform.select({
      ios: {
        shadowColor: '#FFD700',
        shadowOffset: {
          width: 0,
          height: 4,
        },
        shadowOpacity: 0.3,
        shadowRadius: 8,
      },
      android: {
        elevation: 8,
      },
      web: {
        boxShadow: '0 4px 8px rgba(255,215,0,0.3)',
      },
    }),
  },
  starsGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  starsText: {
    marginLeft: 6,
    fontSize: 14,
    fontWeight: '700',
  },
  description: {
    fontSize: 15,
    lineHeight: 22,
    marginBottom: 16,
    opacity: 0.9,
    fontWeight: '400',
  },
  ownerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: 'rgba(255,255,255,0.1)',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  avatarContainer: {
    position: 'relative',
    marginRight: 10,
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  avatarOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    borderRadius: 16,
  },
  ownerName: {
    flex: 1,
    fontSize: 15,
    fontWeight: '600',
    color: '#4A90E2',
  },
});
