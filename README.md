# GitHub Trending Repositories 🌟

A stunning React Native mobile app built with Expo that displays the most starred GitHub repositories created in the last 10 days. Features beautiful glassmorphism UI, smooth animations, and cross-platform compatibility.

![Platforms](https://img.shields.io/badge/platforms-iOS%20|%20Android%20|%20Web-blue)
![Expo](https://img.shields.io/badge/Expo-SDK%2053-000020.svg?style=flat&logo=expo)
![React Native](https://img.shields.io/badge/React%20Native-0.79-61DAFB.svg?style=flat&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6.svg?style=flat&logo=typescript)

## ✨ Features

### 🎯 **Core Functionality**
- 📊 **Real-time Data**: Fetches most starred GitHub repositories from last 10 days
- 🔄 **Infinite Scrolling**: Smooth pagination with pull-to-refresh
- 🔍 **Repository Details**: Name, description, star count, and owner information
- 🔗 **Interactive Links**: Tap to open repositories and profiles in browser

### 🎨 **Stunning UI/UX**
- 🌈 **Gradient Backgrounds**: Dynamic gradients that adapt to light/dark mode
- 🪟 **Glassmorphism Design**: Beautiful frosted glass effects with blur
- 💫 **Smooth Animations**: Staggered entrance animations and micro-interactions
- ⭐ **Golden Star Counters**: Gradient star badges with glow effects
- 🎭 **Dark/Light Mode**: Automatic theme switching
- 📱 **Responsive Design**: Optimized for all screen sizes

### 🚀 **Technical Features**
- 📲 **Cross-Platform**: iOS, Android, and Web support
- ⚡ **Performance Optimized**: Efficient rendering and smooth scrolling
- 🛡️ **Error Handling**: Comprehensive error states and retry mechanisms
- 🔄 **Loading States**: Beautiful animated loading indicators

## 🛠️ Tech Stack

- **Frontend**: React Native with Expo Router
- **Language**: TypeScript for type safety
- **Animations**: React Native Reanimated 3
- **Styling**: React Native StyleSheet with Platform-specific optimizations
- **API**: GitHub REST API
- **Images**: Expo Image for optimized loading
- **Effects**: Expo Blur for glassmorphism
- **Gradients**: Expo Linear Gradient
- **Navigation**: Expo Router with file-based routing

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (version 18 or higher)
- **npm** or **yarn** package manager
- **Git** for version control

### For Mobile Development:
- **Expo Go** app on your phone ([iOS](https://apps.apple.com/app/expo-go/id982107779) | [Android](https://play.google.com/store/apps/details?id=host.exp.exponent))

### For Simulator/Emulator (Optional):
- **Xcode** (for iOS Simulator on macOS)
- **Android Studio** (for Android Emulator)

## 🚀 Quick Start

### 1. **Clone the Repository**
```bash
git clone <your-repo-url>
cd github-trending
```

### 2. **Install Dependencies**
```bash
npm install
```

### 3. **Start the Development Server**
```bash
npx expo start
```

### 4. **Run the App**

After running `npx expo start`, you'll see a QR code and options:

#### **📱 On Physical Device (Recommended)**
- Install **Expo Go** app on your phone
- **iOS**: Open Camera app and scan the QR code
- **Android**: Open Expo Go app and scan the QR code

#### **💻 In Web Browser**
```bash
# Press 'w' in terminal or visit:
http://localhost:8081
```

#### **📲 On Simulator/Emulator**
```bash
# iOS Simulator (macOS only)
npx expo start --ios
# or press 'i' in terminal

# Android Emulator  
npx expo start --android
# or press 'a' in terminal
```

## 🎮 Available Scripts

```bash
# Start development server
npm start
# or
npx expo start

# Start with cache cleared
npx expo start --clear

# Platform-specific starts
npx expo start --ios        # iOS Simulator
npx expo start --android    # Android Emulator  
npx expo start --web        # Web browser

# Code quality
npm run lint                # Run ESLint

# Reset project (removes example code)
npm run reset-project
```

## 🌐 GitHub API Integration

The app fetches data from GitHub's Search API:

```typescript
// API Endpoint Structure
https://api.github.com/search/repositories
  ?q=created:>YYYY-MM-DD     // Repositories from last 10 days
  &sort=stars                // Sort by star count  
  &order=desc                // Descending order
  &page=N                    // Pagination
  &per_page=30              // Results per page
```

**Rate Limiting**: GitHub API allows 60 requests/hour for unauthenticated requests.

## 📁 Project Structure

```
github-trending/
├── 📱 app/                     # App screens (Expo Router)
│   ├── _layout.tsx            # Root layout with navigation
│   └── (tabs)/               # Tab-based navigation
│       ├── _layout.tsx       # Tab layout configuration
│       ├── index.tsx         # Home screen (main app)
│       └── explore.tsx       # Hidden explore tab
├── 🧩 components/             # Reusable UI components
│   ├── RepositoryItem.tsx    # Individual repo card with animations
│   ├── RepositoryList.tsx    # List with infinite scroll
│   ├── ThemedText.tsx        # Typography component
│   ├── ThemedView.tsx        # Container component
│   └── ui/                   # Base UI components
│       ├── IconSymbol.tsx    # Cross-platform icons
│       └── TabBarBackground.tsx # Platform-specific tab styling
├── 🔧 services/              # API and external services
│   └── githubApi.ts          # GitHub API integration
├── 🪝 hooks/                  # Custom React hooks
│   ├── useColorScheme.ts     # Theme detection
│   └── useThemeColor.ts      # Color management
├── 🎨 constants/             # App constants and themes
│   └── Colors.ts             # Color palette
├── 🛠️ utils/                  # Utility functions
│   └── platformStyles.ts     # Platform-specific styling
├── 📋 assets/                # Static assets
│   ├── images/               # App icons and images
│   └── fonts/                # Custom fonts
├── ⚙️ metro.config.js        # Metro bundler configuration
├── 🧹 polyfill.js            # Warning suppression
└── 📄 Configuration files
    ├── app.json              # Expo configuration
    ├── package.json          # Dependencies and scripts
    ├── tsconfig.json         # TypeScript configuration
    └── eslint.config.js      # ESLint rules
```

## 🎨 Design System

### **Color Palette**
- **Light Mode**: Purple-pink gradient (`#667eea` → `#764ba2` → `#f093fb`)
- **Dark Mode**: Deep blue gradient (`#1a1a2e` → `#16213e` → `#0f3460`)
- **Accent**: Golden gradients for star counters
- **Glass Effects**: Semi-transparent overlays with blur

### **Typography**
- **Primary Font**: System default (San Francisco on iOS, Roboto on Android)
- **Monospace**: SpaceMono for code elements
- **Weights**: Light (300), Regular (400), Medium (500), SemiBold (600), Bold (700), ExtraBold (800)

### **Animations**
- **Entrance**: Staggered FadeInDown with spring physics
- **Interactions**: Scale and opacity transforms on press
- **Loading**: Rotating indicators with smooth transitions

## 🔧 Troubleshooting

### **Common Issues**

#### **1. Metro bundler won't start**
```bash
# Clear Metro cache
npx expo start --clear

# Reset node modules
rm -rf node_modules
npm install
```

#### **2. App won't load on device**
- Ensure phone and computer are on same WiFi network
- Check firewall settings
- Try USB connection if available

#### **3. Build errors**
```bash
# Clear all caches
npx expo install --fix
npx expo start --clear
```

#### **4. Network/API errors**
- Check internet connection
- Verify GitHub API rate limits
- Try refreshing the app

### **Platform-Specific Issues**

#### **iOS Simulator**
- Requires macOS and Xcode
- Install iOS Simulator via Xcode

#### **Android Emulator**
- Requires Android Studio
- Enable virtualization in BIOS
- Allocate sufficient RAM (4GB+)

#### **Web Issues**
- Some React Native features limited on web
- Use Chrome/Firefox for best experience

## 📊 Assessment Compliance

This app fully meets the specified requirements:

| Requirement | Status | Implementation |
|-------------|--------|---------------|
| ✅ Most starred repos (last 10 days) | **Complete** | Dynamic date calculation |
| ✅ Responsive mobile design | **Complete** | Optimized for all screen sizes |
| ✅ One repository per row | **Complete** | Card-based list layout |
| ✅ Repository name & description | **Complete** | Prominent display with truncation |
| ✅ Star count display | **Complete** | Golden gradient counters |
| ✅ Owner username & avatar | **Complete** | Interactive owner information |
| ✅ Pagination/infinite scroll | **Complete** | Smooth infinite loading |
| ✅ Error handling | **Complete** | Comprehensive error states |
| ✅ Loading states | **Complete** | Beautiful animated indicators |

## 🚀 Deployment

### **Expo Application Services (EAS)**
```bash
# Install EAS CLI
npm install -g eas-cli

# Configure EAS
eas build:configure

# Build for platforms
eas build --platform ios
eas build --platform android
eas build --platform all
```

### **Web Deployment**
```bash
# Export static web build
npx expo export --platform web

# Deploy to Netlify, Vercel, or GitHub Pages
```

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **GitHub API** for providing repository data
- **Expo Team** for the amazing development platform
- **React Native Community** for the powerful framework
- **Design Inspiration** from modern mobile app trends

## 📞 Support

If you encounter any issues or have questions:

1. Check the [Troubleshooting](#🔧-troubleshooting) section
2. Search [GitHub Issues](../../issues)
3. Create a new issue with detailed information
4. Join the [Expo Discord](https://chat.expo.dev) for community support

---

**Made with ❤️ using Expo and React Native**

*This app showcases modern mobile development practices with beautiful UI design, smooth animations, and cross-platform compatibility.*
