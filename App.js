import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { LanguageProvider, LanguageContext, translations } from './LanguageContext';
import {
  View, Text, TouchableOpacity, StyleSheet, StatusBar,
  Animated, Dimensions, TouchableWithoutFeedback,
} from 'react-native';

import WelcomeScreen from './screens/LoginScreen';
import TodayScreen from './screens/TodayScreen';
import PracticesScreen from './screens/PracticesScreen';
import PracticeDetailScreen from './screens/PracticeDetailScreen';
import FeelingsScreen from './screens/FeelingsScreen';
import JourneyScreen from './screens/JourneyScreen';
import DiaryScreen from './screens/DiaryScreen';
import LessonsScreen from './screens/LessonsScreen';
import LessonDetailScreen from './screens/LessonDetailScreen';
import VideoDetailScreen from './screens/VideoDetailScreen';
import TestsScreen from './screens/TestsScreen';
import TestDetailScreen from './screens/TestDetailScreen';
import SF36DetailScreen from './screens/SF36DetailScreen';

const Stack = createStackNavigator();
const DRAWER_WIDTH = 280;
const { width: SCREEN_WIDTH } = Dimensions.get('window');

const C = {
  primary: '#8AC1DF',
  primaryMid: '#6FAFD1',
  primaryDark: '#4F8FB3',
  accentLight: '#EAF4FB',
  background: '#F7FBFE',
  titleText: '#23404F',
  bodyText: '#4E6978',
  secondaryText: '#7F9AA8',
  orange: '#F08A5D',
  white: '#FFFFFF',
  border: '#D9EAF4',
};

// ── Drawer Context ────────────────────────────────────────────────────────────
const DrawerContext = React.createContext({ open: () => {}, close: () => {}, userName: {} });

// ── Language Toggle ───────────────────────────────────────────────────────────
function LanguageToggle() {
  const { language, setLanguage, getOtherLangs } = React.useContext(LanguageContext);
  const others = getOtherLangs ? getOtherLangs() : [];
  if (!others.length) return null;
  return (
    <View style={{ flexDirection: 'row', gap: 6, marginRight: 12 }}>
      {others.map(l => (
        <TouchableOpacity key={l.code} onPress={() => setLanguage(l.code)} style={styles.langBtn}>
          <Text style={styles.langBtnText}>{l.label}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

// ── Hamburger Button ──────────────────────────────────────────────────────────
function HamburgerBtn() {
  const { open } = React.useContext(DrawerContext);
  return (
    <TouchableOpacity onPress={open} style={styles.hamburger}>
      <View style={styles.hamburgerLine} />
      <View style={styles.hamburgerLine} />
      <View style={[styles.hamburgerLine, { width: 16 }]} />
    </TouchableOpacity>
  );
}

// ── Lang Pill ─────────────────────────────────────────────────────────────────
function LangPill({ code, label }) {
  const { language, setLanguage } = React.useContext(LanguageContext);
  const isActive = language === code;
  return (
    <TouchableOpacity
      style={[styles.langPill, isActive && styles.langPillActive]}
      onPress={() => setLanguage(code)}
    >
      <Text style={[styles.langPillText, isActive && styles.langPillTextActive]}>{label}</Text>
    </TouchableOpacity>
  );
}

// ── Custom Drawer Panel ───────────────────────────────────────────────────────
function DrawerPanel({ translateX, isOpen, onClose, currentScreen, onNavigate }) {
  const { language } = React.useContext(LanguageContext);
  const { userName } = React.useContext(DrawerContext);
  const t = translations[language];
  const displayName = [userName?.firstName, userName?.lastName].filter(Boolean).join(' ') || '';

  const items = [
    { name: 'Today',     label: t.today,    icon: 'today-outline',       iconActive: 'today' },
    { name: 'Practices', label: t.practices,icon: 'fitness-outline',     iconActive: 'fitness' },
    { name: 'Journey',   label: t.journey,  icon: 'map-outline',         iconActive: 'map' },
    { name: 'Lessons',   label: t.lectures, icon: 'play-circle-outline', iconActive: 'play-circle' },
    { name: 'Diary',     label: t.diary,    icon: 'book-outline',        iconActive: 'book' },
    { name: 'Tests',     label: t.tests,    icon: 'stats-chart-outline', iconActive: 'stats-chart' },
  ];

  const overlayOpacity = translateX.interpolate({
    inputRange: [-DRAWER_WIDTH, 0],
    outputRange: [0, 0.45],
    extrapolate: 'clamp',
  });

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <TouchableWithoutFeedback onPress={onClose}>
          <Animated.View style={[styles.overlay, { opacity: overlayOpacity }]} />
        </TouchableWithoutFeedback>
      )}

      {/* Drawer */}
      <Animated.View style={[styles.drawerPanel, { transform: [{ translateX }] }]}>
        {/* Header */}
        <View style={styles.drawerHeader}>
          <View style={styles.drawerIconCircle}>
            <Ionicons name="person" size={28} color={C.white} />
          </View>
          <Text style={styles.drawerAppName}>
            {displayName || (language === 'ru' ? 'Пользователь' : language === 'kz' ? 'Пайдаланушы' : 'User')}
          </Text>
          <Text style={styles.drawerAppSub}>
            {language === 'ru' ? 'Профилактика парапроктита' : language === 'kz' ? 'Парапроктитті алдын алу' : 'Paraproctitis prevention'}
          </Text>
        </View>

        <View style={styles.drawerDivider} />

        {/* Menu items */}
        <View style={styles.drawerMenu}>
          {items.map(item => {
            const isActive = currentScreen === item.name;
            return (
              <TouchableOpacity
                key={item.name}
                style={[styles.drawerItem, isActive && styles.drawerItemActive]}
                onPress={() => { onNavigate(item.name); onClose(); }}
                activeOpacity={0.75}
              >
                <View style={[styles.drawerItemIcon, isActive && styles.drawerItemIconActive]}>
                  <Ionicons
                    name={isActive ? item.iconActive : item.icon}
                    size={20}
                    color={isActive ? C.white : C.primaryDark}
                  />
                </View>
                <Text style={[styles.drawerItemLabel, isActive && styles.drawerItemLabelActive]}>
                  {item.label}
                </Text>
                {isActive && <View style={styles.drawerItemDot} />}
              </TouchableOpacity>
            );
          })}
        </View>

        <View style={styles.drawerDivider} />

        {/* Language pills */}
        <View style={styles.drawerLangRow}>
          {[{ code: 'ru', label: 'РУС' }, { code: 'kz', label: 'ҚАЗ' }, { code: 'en', label: 'ENG' }].map(l => (
            <LangPill key={l.code} code={l.code} label={l.label} />
          ))}
        </View>
      </Animated.View>
    </>
  );
}

// ── Main App with custom drawer ───────────────────────────────────────────────
function MainApp({ userName = {} }) {
  const { language } = React.useContext(LanguageContext);
  const t = translations[language];
  const navigationRef = React.useRef(null);

  const [currentScreen, setCurrentScreen] = React.useState('Today');
  const [drawerOpen, setDrawerOpen] = React.useState(false);
  const translateX = React.useRef(new Animated.Value(-DRAWER_WIDTH)).current;

  const openDrawer = () => {
    setDrawerOpen(true);
    Animated.timing(translateX, {
      toValue: 0,
      duration: 260,
      useNativeDriver: true,
    }).start();
  };

  const closeDrawer = () => {
    Animated.timing(translateX, {
      toValue: -DRAWER_WIDTH,
      duration: 220,
      useNativeDriver: true,
    }).start(() => setDrawerOpen(false));
  };

  const navigateTo = (screen) => {
    setCurrentScreen(screen);
    if (navigationRef.current) {
      navigationRef.current.navigate(screen);
    }
  };

  const backLabel = language === 'kz' ? '\u0410\u0440\u0442\u049b\u0430' : language === 'en' ? 'Back' : '\u041d\u0430\u0437\u0430\u0434';

  const headerOpts = (title, showHamburger = true) => ({
    title,
    headerStyle: { backgroundColor: C.primary },
    headerTintColor: C.white,
    headerTitleStyle: { fontWeight: '700' },
    headerLeft: showHamburger ? () => <HamburgerBtn /> : undefined,
    headerRight: () => <LanguageToggle />,
    headerBackTitle: backLabel,
  });

  const detailOpts = {
    headerStyle: { backgroundColor: C.primary },
    headerTintColor: C.white,
    headerTitleStyle: { fontWeight: '700', fontSize: 14 },
    headerRight: () => <LanguageToggle />,
    headerBackTitle: backLabel,
  };

  return (
    <DrawerContext.Provider value={{ open: openDrawer, close: closeDrawer, userName }}>
      <View style={{ flex: 1 }}>
        <NavigationContainer
          ref={navigationRef}
          onStateChange={(state) => {
            if (state) {
              const route = state.routes[state.index];
              setCurrentScreen(route.name);
            }
          }}
        >
          <Stack.Navigator>
            <Stack.Screen name="Today"     component={TodayScreen}    options={headerOpts(t.today)} />
            <Stack.Screen name="Practices" component={PracticesScreen} options={headerOpts(t.practices)} />
            <Stack.Screen name="PracticeDetail" component={PracticeDetailScreen} options={detailOpts} />
            <Stack.Screen name="Journey"   component={JourneyScreen}  options={headerOpts(t.journey)} />
            <Stack.Screen name="Lessons"   component={LessonsScreen}  options={headerOpts(t.lectures)} />
            <Stack.Screen name="LessonDetail" component={LessonDetailScreen} options={detailOpts} />
            <Stack.Screen name="VideoDetail"  component={VideoDetailScreen}  options={detailOpts} />
            <Stack.Screen name="Diary"     component={DiaryScreen}    options={headerOpts(t.diary)} />
            <Stack.Screen name="Tests"     component={TestsScreen}    options={headerOpts(t.tests)} />
            <Stack.Screen name="TestDetail"   component={TestDetailScreen}   options={detailOpts} />
            <Stack.Screen name="SF36Detail"   component={SF36DetailScreen}   options={detailOpts} />
            <Stack.Screen name="Feelings"  component={FeelingsScreen} options={detailOpts} />
          </Stack.Navigator>
        </NavigationContainer>

        {/* Custom drawer rendered on top */}
        <DrawerPanel
          translateX={translateX}
          isOpen={drawerOpen}
          onClose={closeDrawer}
          currentScreen={currentScreen}
          onNavigate={navigateTo}
        />
      </View>
    </DrawerContext.Provider>
  );
}

// ── Root ──────────────────────────────────────────────────────────────────────
function AppNavigator() {
  const [started, setStarted] = React.useState(false);
  const [userName, setUserName] = React.useState({ firstName: '', lastName: '' });

  const handleLogin = async (info) => {
    setUserName({ firstName: info.firstName, lastName: info.lastName });
    try {
      await AsyncStorage.setItem('userName', JSON.stringify({ firstName: info.firstName, lastName: info.lastName }));
    } catch (_) {}
    setStarted(true);
  };

  if (!started) {
    return (
      <NavigationContainer>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="Welcome">
            {() => <WelcomeScreen onLogin={handleLogin} />}
          </Stack.Screen>
        </Stack.Navigator>
      </NavigationContainer>
    );
  }

  return <MainApp userName={userName} />;
}

export default function App() {
  return (
    <LanguageProvider>
      <StatusBar barStyle="light-content" backgroundColor={C.primaryDark} />
      <AppNavigator />
    </LanguageProvider>
  );
}

const styles = StyleSheet.create({
  hamburger: {
    marginLeft: 14,
    padding: 6,
    gap: 5,
    justifyContent: 'center',
  },
  hamburgerLine: {
    width: 22,
    height: 2.5,
    backgroundColor: C.white,
    borderRadius: 2,
  },
  langBtn: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 8,
  },
  langBtnText: { color: C.white, fontWeight: '700', fontSize: 12 },

  overlay: {
    position: 'absolute', top: 0, left: 0,
    width: SCREEN_WIDTH, height: '100%',
    backgroundColor: '#000',
    zIndex: 10,
  },
  drawerPanel: {
    position: 'absolute', top: 0, left: 0,
    width: DRAWER_WIDTH, height: '100%',
    backgroundColor: C.background,
    zIndex: 20,
    shadowColor: '#000',
    shadowOffset: { width: 4, height: 0 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 16,
  },
  drawerHeader: {
    paddingHorizontal: 20, paddingTop: 56, paddingBottom: 16,
    alignItems: 'center',
  },
  drawerIconCircle: {
    width: 60, height: 60, borderRadius: 30,
    backgroundColor: C.primaryDark,
    justifyContent: 'center', alignItems: 'center',
    marginBottom: 12,
  },
  drawerAppName: { fontSize: 18, fontWeight: '800', color: C.titleText, marginBottom: 4 },
  drawerAppSub:  { fontSize: 12, color: C.secondaryText, fontWeight: '500' },
  drawerDivider: {
    height: 1, backgroundColor: C.border,
    marginHorizontal: 16, marginVertical: 10,
  },
  drawerMenu: { paddingHorizontal: 12, gap: 4 },
  drawerItem: {
    flexDirection: 'row', alignItems: 'center',
    borderRadius: 14, paddingVertical: 12, paddingHorizontal: 12, gap: 12,
  },
  drawerItemActive:     { backgroundColor: C.accentLight },
  drawerItemIcon: {
    width: 36, height: 36, borderRadius: 10,
    backgroundColor: C.accentLight,
    justifyContent: 'center', alignItems: 'center',
  },
  drawerItemIconActive: { backgroundColor: C.primaryDark },
  drawerItemLabel:      { flex: 1, fontSize: 15, fontWeight: '600', color: C.bodyText },
  drawerItemLabelActive:{ color: C.titleText, fontWeight: '700' },
  drawerItemDot: {
    width: 7, height: 7, borderRadius: 4, backgroundColor: C.primaryDark,
  },
  drawerLangRow: {
    flexDirection: 'row', justifyContent: 'center',
    gap: 10, paddingHorizontal: 16, paddingVertical: 16,
  },
  langPill: {
    paddingHorizontal: 16, paddingVertical: 8,
    borderRadius: 20, borderWidth: 1.5,
    borderColor: C.border, backgroundColor: C.white,
  },
  langPillActive:    { backgroundColor: C.primaryDark, borderColor: C.primaryDark },
  langPillText:      { fontSize: 13, fontWeight: '700', color: C.secondaryText },
  langPillTextActive:{ color: C.white },
});