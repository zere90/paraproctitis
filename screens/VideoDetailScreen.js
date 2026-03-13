import React, { useContext, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Linking, Alert, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LanguageContext, translations } from '../LanguageContext';
import { videosData } from './LessonsScreen';

const C = {
  primary: '#8AC1DF',
  primaryMid: '#6FAFD1',
  primaryDark: '#4F8FB3',
  accentLight: '#EAF4FB',
  background: '#F7FBFE',
  titleText: '#23404F',
  bodyText: '#4E6978',
  secondaryText: '#7F9AA8',
  white: '#FFFFFF',
  border: '#D9EAF4',
};

const WATCH_LABELS  = { ru: 'Смотреть на YouTube', kz: 'YouTube-та қарау',   en: 'Watch on YouTube' };
const HINT_LABELS   = { ru: 'Видео откроется в приложении YouTube или браузере', kz: 'Бейне YouTube қосымшасында немесе браузерде ашылады', en: 'Video will open in the YouTube app or browser' };
const BANNER_LABELS = { ru: 'Видео-лекция', kz: 'Бейне-лекция', en: 'Video lecture' };

// Extract YouTube video ID from any YouTube URL format
function getYoutubeId(url) {
  if (!url) return null;
  const patterns = [
    /youtu\.be\/([^?&#]+)/,
    /youtube\.com\/watch\?v=([^&#]+)/,
    /youtube\.com\/embed\/([^?&#]+)/,
  ];
  for (const re of patterns) {
    const m = url.match(re);
    if (m) return m[1];
  }
  return null;
}

function getThumbnailUrl(videoUrl) {
  const id = getYoutubeId(videoUrl);
  return id ? `https://img.youtube.com/vi/${id}/hqdefault.jpg` : null;
}

export default function VideoDetailScreen({ route, navigation }) {
  const { videoId } = route.params;
  const { language } = useContext(LanguageContext);
  const t = translations[language];
  const video = videosData.find((v) => v.id === videoId);

  const getTitle = () => language === 'kz' ? video?.titleKz : language === 'en' ? (video?.titleEn || video?.titleRu) : video?.titleRu;
  const getDesc  = () => language === 'kz' ? video?.descKz  : language === 'en' ? (video?.descEn  || video?.descRu)  : video?.descRu;

  useEffect(() => {
    navigation.setOptions({ title: BANNER_LABELS[language] || BANNER_LABELS.ru });
  }, [language]);

  const handleOpen = async () => {
    const supported = await Linking.canOpenURL(video.url);
    if (supported) await Linking.openURL(video.url);
    else Alert.alert(t.error, t.linkError);
  };

  if (!video) return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ color: C.secondaryText }}>{t.videoNotFound}</Text>
    </View>
  );

  const thumb = getThumbnailUrl(video.url);

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.content}>

        {/* Thumbnail */}
        <TouchableOpacity style={styles.thumbWrapper} onPress={handleOpen} activeOpacity={0.9}>
          {thumb ? (
            <Image source={{ uri: thumb }} style={styles.thumbImage} resizeMode="cover" />
          ) : (
            <View style={[styles.thumbImage, styles.thumbFallback]}>
              <Ionicons name="logo-youtube" size={52} color={C.white} />
            </View>
          )}
          {/* Play overlay */}
          <View style={styles.playOverlay}>
            <View style={styles.playCircle}>
              <Ionicons name="play" size={28} color={C.white} style={{ marginLeft: 3 }} />
            </View>
          </View>
        </TouchableOpacity>

        {/* Info card */}
        <View style={styles.card}>
          <Text style={styles.videoTitle}>{getTitle()}</Text>
          <View style={styles.divider} />
          <Text style={styles.videoDesc}>{getDesc()}</Text>
        </View>

        {/* YouTube button */}
        <TouchableOpacity style={styles.ytButton} onPress={handleOpen} activeOpacity={0.85}>
          <Ionicons name="logo-youtube" size={20} color={C.white} style={{ marginRight: 8 }} />
          <Text style={styles.ytButtonText}>{WATCH_LABELS[language] || WATCH_LABELS.ru}</Text>
        </TouchableOpacity>

        {/* Hint */}
        <View style={styles.hintCard}>
          <Ionicons name="bulb-outline" size={15} color={C.primaryMid} style={{ marginRight: 8 }} />
          <Text style={styles.hintText}>{HINT_LABELS[language] || HINT_LABELS.ru}</Text>
        </View>

      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: C.background },
  content:   { maxWidth: 448, width: '100%', alignSelf: 'center', padding: 16, paddingBottom: 32 },

  thumbWrapper: { borderRadius: 20, overflow: 'hidden', marginBottom: 14, height: 200 },
  thumbImage:   { width: '100%', height: '100%', backgroundColor: C.primary },
  thumbFallback:{ justifyContent: 'center', alignItems: 'center' },

  playOverlay: {
    position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
    justifyContent: 'center', alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.18)',
  },
  playCircle: {
    width: 62, height: 62, borderRadius: 31,
    backgroundColor: 'rgba(0,0,0,0.55)',
    justifyContent: 'center', alignItems: 'center',
  },

  card: {
    backgroundColor: C.white, borderRadius: 18, padding: 20, marginBottom: 14,
    borderWidth: 1, borderColor: C.border,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.04, shadowRadius: 8, elevation: 2,
  },
  videoTitle: { fontSize: 16, fontWeight: '700', color: C.titleText, lineHeight: 22, marginBottom: 12 },
  divider:    { height: 1, backgroundColor: C.border, marginBottom: 12 },
  videoDesc:  { fontSize: 13, color: C.secondaryText, lineHeight: 19 },

  ytButton: {
    backgroundColor: '#FF0000', borderRadius: 14, paddingVertical: 15,
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginBottom: 12,
    shadowColor: '#FF0000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.25, shadowRadius: 8, elevation: 4,
  },
  ytButtonText: { color: C.white, fontSize: 16, fontWeight: '700' },

  hintCard: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: C.accentLight, borderRadius: 12, padding: 13,
    borderWidth: 1, borderColor: C.border,
  },
  hintText: { flex: 1, fontSize: 12, color: C.bodyText, lineHeight: 17 },
});