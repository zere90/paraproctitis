import React, { useContext, useEffect, useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Image } from 'react-native';

function getYoutubeId(url) {
  if (!url) return null;
  const patterns = [/youtu\.be\/([^?&#]+)/, /youtube\.com\/watch\?v=([^&#]+)/, /youtube\.com\/embed\/([^?&#]+)/];
  for (const re of patterns) { const m = url.match(re); if (m) return m[1]; }
  return null;
}
import { Ionicons } from '@expo/vector-icons';
import { LanguageContext, translations } from '../LanguageContext';
import { lessonsData } from '../lessonsData';

const C = {
  primary: '#8AC1DF',
  primaryMid: '#8AC1DF',
  primarySoft: '#6FAFD1',
  accentLight: '#EAF4FB',
  background: '#F7FBFE',
  titleText: '#23404F',
  bodyText: '#4E6978',
  secondaryText: '#7F9AA8',
  white: '#FFFFFF',
  border: '#D9EAF4',
};

export const videosData = [
  { id: '0', url: 'https://youtu.be/q5-w5_Y_90o', titleRu: 'Общий обзор парапроктита', titleKz: 'Парапроктитке жалпы шолу', titleEn: 'Overview of paraproctitis', descRu: 'Полный обзор заболевания: причины, виды, диагностика и лечение', descKz: 'Аурудың толық шолуы: себептері, түрлері, диагностика және ем', descEn: 'Full disease overview: causes, types, diagnosis and treatment' },
  { id: '1', url: 'https://www.youtube.com/watch?v=aBQtKloGap0', titleRu: 'Острый парапроктит — симптомы и методы лечения', titleKz: 'Жедел парапроктит — белгілері мен емдеу әдістері', titleEn: 'Acute paraproctitis — symptoms and treatment', descRu: 'Подробный разбор симптомов и современных методов лечения', descKz: 'Белгілері мен заманауи емдеу әдістерінің толық талдауы', descEn: 'Detailed breakdown of symptoms and modern treatments' },
  { id: '2', url: 'https://www.youtube.com/watch?v=LXFjkHA1PvU', titleRu: 'Парапроктит — симптомы и лечение в ОН КЛИНИК', titleKz: 'Парапроктит — ОН КЛИНИК-тегі белгілер мен ем', titleEn: 'Paraproctitis — symptoms and treatment at ON CLINIC', descRu: 'Экспертное мнение специалистов клиники', descKz: 'Клиника мамандарының сараптамалық пікірі', descEn: 'Expert opinion from clinic specialists' },
  { id: '3', url: 'https://www.youtube.com/watch?v=_oD_BY65XuE', titleRu: 'Все о парапроктите — виды и симптомы', titleKz: 'Парапроктит туралы бәрі — ауру түрлері мен белгілері', titleEn: 'All about paraproctitis — types and symptoms', descRu: 'Полный обзор видов парапроктита и их проявлений', descKz: 'Парапроктит түрлері мен олардың көріністерінің толық шолуы', descEn: 'Complete overview of paraproctitis types and manifestations' },
  { id: '4', url: 'https://www.youtube.com/watch?v=AQ-Zlh19E6Y', titleRu: 'Парапроктит: что делать, как вылечить?', titleKz: 'Парапроктит: не істеу керек, қалай емдеу?', titleEn: 'Paraproctitis: what to do, how to treat?', descRu: 'Практические рекомендации при диагнозе парапроктит', descKz: 'Парапроктит диагнозы кезіндегі практикалық ұсыныстар', descEn: 'Practical recommendations for paraproctitis diagnosis' },
  { id: '5', url: 'https://www.youtube.com/watch?v=MnvO5verPx8', titleRu: 'Парапроктит — крайне опасное заболевание', titleKz: 'Парапроктит — өте қауіпті ауру', titleEn: 'Paraproctitis — a very dangerous disease', descRu: 'Обзор, симптомы, диагностика, лечение, профилактика', descKz: 'Шолу, белгілер, диагностика, ем, профилактика', descEn: 'Overview, symptoms, diagnosis, treatment, prevention' },
  { id: '6', url: 'https://www.youtube.com/watch?v=uEvC5Qk4Hc4', titleRu: 'Парапроктит — что это и как лечить?', titleKz: 'Парапроктит — бұл не және қалай емдеу керек?', titleEn: 'Paraproctitis — what is it and how to treat?', descRu: 'Доступное объяснение заболевания и методов терапии', descKz: 'Аурудың және терапия әдістерінің қолжетімді түсіндірмесі', descEn: 'Accessible explanation of the disease and therapy methods' },
  { id: '7', url: 'https://www.youtube.com/watch?v=_dSlZJXxT8s', titleRu: 'Острый парапроктит — одноэтапное лазерное лечение', titleKz: 'Жедел парапроктит — бір кезеңді лазерлік ем', titleEn: 'Acute paraproctitis — single-stage laser treatment', descRu: 'Современный метод лазерного хирургического лечения', descKz: 'Лазерлік хирургиялық емдеудің заманауи әдісі', descEn: 'Modern laser surgical treatment method' },
  { id: '8', url: 'https://www.youtube.com/watch?v=PkBP_LfsT3w', titleRu: 'Методы лечения парапроктита', titleKz: 'Парапроктитті емдеу әдістері', titleEn: 'Paraproctitis treatment methods', descRu: 'Сравнение консервативных и хирургических методов', descKz: 'Консервативті және хирургиялық емдеу әдістерін салыстыру', descEn: 'Comparison of conservative and surgical treatment methods' },
  { id: '9', url: 'https://www.youtube.com/watch?v=z63J6Pq-z9k', titleRu: 'Парапроктит и свищ прямой кишки', titleKz: 'Парапроктит және тік ішектің жыланкөзі', titleEn: 'Paraproctitis and rectal fistula', descRu: 'Связь парапроктита с образованием свищей, лечение', descKz: 'Парапроктиттің жыланкөз пайда болуымен байланысы, ем', descEn: 'Link between paraproctitis and fistula formation, treatment' },
];

const getTitle = (item, lang) => lang === 'kz' ? item.titleKz : lang === 'en' ? (item.titleEn || item.titleRu) : item.titleRu;
const getDesc  = (item, lang) => lang === 'kz' ? item.descKz  : lang === 'en' ? (item.descEn  || item.descRu)  : item.descRu;

export default function LessonsScreen({ navigation }) {
  const { language } = useContext(LanguageContext);
  const t = translations[language];
  const [activeTab, setActiveTab] = useState('text');

  useEffect(() => {
    navigation.setOptions({ title: t.lectures });
  }, [language]);

  return (
    <View style={styles.wrapper}>
      {/* Tabs */}
      <View style={styles.tabRow}>
        {[
          { key: 'text',  icon: 'book-outline',     label: t.textLectures },
          { key: 'video', icon: 'videocam-outline',  label: t.videoLectures },
        ].map((tab) => (
          <TouchableOpacity
            key={tab.key}
            style={[styles.tab, activeTab === tab.key && styles.tabActive]}
            onPress={() => setActiveTab(tab.key)}
          >
            <Ionicons name={tab.icon} size={15} color={activeTab === tab.key ? C.white : C.primaryMid} style={{ marginRight: 6 }} />
            <Text style={[styles.tabText, activeTab === tab.key && styles.tabTextActive]}>{tab.label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {activeTab === 'text' ? (
        <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
          <View style={styles.content}>
            <Text style={styles.title}>{t.lessonsTitle}</Text>
            {lessonsData.map((lesson) => (
              <TouchableOpacity
                key={lesson.id}
                style={styles.lessonCard}
                onPress={() => navigation.navigate('LessonDetail', { lessonId: lesson.id })}
                activeOpacity={0.8}
              >
                {/* Thumbnail image */}
                {lesson.image ? (
                  <Image
                    source={{ uri: lesson.image }}
                    style={styles.lessonThumb}
                    resizeMode="cover"
                  />
                ) : (
                  <View style={styles.lessonThumbPlaceholder}>
                    <Ionicons name="document-text" size={22} color={C.primaryMid} />
                  </View>
                )}
                <View style={styles.textContainer}>
                  <Text style={styles.lessonTitle}>
                    {language === 'kz' ? lesson.titleKz : language === 'en' ? (lesson.titleEn || lesson.titleRu) : lesson.titleRu}
                  </Text>
                  <Text style={styles.readMore}>{t.readMore}</Text>
                </View>
                <Ionicons name="chevron-forward" size={20} color={C.secondaryText} />
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>
      ) : (
        <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
          <View style={styles.content}>
            <Text style={styles.title}>{t.videoLectures}</Text>
            {videosData.map((video) => (
              <TouchableOpacity
                key={video.id}
                style={styles.videoCard}
                onPress={() => navigation.navigate('VideoDetail', { videoId: video.id })}
                activeOpacity={0.8}
              >
                <View style={styles.videoThumb}>
                  {getYoutubeId(video.url) ? (
                    <Image
                      source={{ uri: `https://img.youtube.com/vi/${getYoutubeId(video.url)}/mqdefault.jpg` }}
                      style={{ width: '100%', height: '100%', borderRadius: 14 }}
                      resizeMode="cover"
                    />
                  ) : (
                    <Ionicons name="logo-youtube" size={28} color={C.white} />
                  )}
                </View>
                <View style={styles.textContainer}>
                  <Text style={styles.videoTitle} numberOfLines={2}>{getTitle(video, language)}</Text>
                  <Text style={styles.videoDesc} numberOfLines={1}>{getDesc(video, language)}</Text>
                </View>
                <Ionicons name="chevron-forward" size={18} color={C.secondaryText} />
              </TouchableOpacity>
            ))}
            <View style={styles.hintCard}>
              <Ionicons name="bulb-outline" size={16} color={C.primaryMid} style={{ marginRight: 8 }} />
              <Text style={styles.hintText}>{t.videoHint}</Text>
            </View>
          </View>
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper:    { flex: 1, backgroundColor: C.background },
  tabRow: {
    flexDirection: 'row', backgroundColor: C.white,
    paddingHorizontal: 16, paddingVertical: 12,
    borderBottomWidth: 1, borderBottomColor: C.border, gap: 10,
  },
  tab:        { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 9, borderRadius: 22, borderWidth: 1.5, borderColor: C.primaryMid },
  tabActive:  { backgroundColor: C.primaryMid, borderColor: C.primaryMid },
  tabText:    { fontSize: 13, fontWeight: '600', color: C.primaryMid },
  tabTextActive: { color: C.white },
  container:  { flex: 1 },
  content:    { maxWidth: 448, width: '100%', alignSelf: 'center', padding: 16 },
  title:      { fontSize: 20, fontWeight: '800', color: C.titleText, marginBottom: 14, letterSpacing: -0.3 },

  lessonCard: {
    backgroundColor: C.white, borderRadius: 16, padding: 14, marginBottom: 10,
    flexDirection: 'row', alignItems: 'center',
    borderWidth: 1, borderColor: C.border,
    shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.03, shadowRadius: 6, elevation: 1,
  },
  lessonThumb: {
    width: 64, height: 52, borderRadius: 10,
    marginRight: 14, backgroundColor: C.accentLight,
  },
  lessonThumbPlaceholder: {
    width: 64, height: 52, borderRadius: 10,
    marginRight: 14, backgroundColor: C.accentLight,
    justifyContent: 'center', alignItems: 'center',
  },
  textContainer:  { flex: 1 },
  lessonTitle:    { fontSize: 14, fontWeight: '600', color: C.titleText, marginBottom: 4 },
  readMore:       { fontSize: 12, color: C.primarySoft, fontWeight: '600' },

  videoCard: {
    backgroundColor: C.white, borderRadius: 16, padding: 14, marginBottom: 10,
    flexDirection: 'row', alignItems: 'center',
    borderWidth: 1, borderColor: C.border,
    shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.03, shadowRadius: 6, elevation: 1,
  },
  videoThumb:  { width: 56, height: 56, borderRadius: 14, backgroundColor: C.primaryMid, justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  videoTitle:  { fontSize: 13, fontWeight: '600', color: C.titleText, marginBottom: 4, lineHeight: 18 },
  videoDesc:   { fontSize: 12, color: C.secondaryText },
  hintCard: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: C.accentLight, borderRadius: 12, padding: 14,
    marginTop: 6, marginBottom: 24, borderWidth: 1, borderColor: C.border,
  },
  hintText: { flex: 1, fontSize: 12, color: C.bodyText, lineHeight: 17 },
});