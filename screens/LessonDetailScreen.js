import React, { useContext, useEffect } from 'react';
import { View, Text, ScrollView, Image, StyleSheet } from 'react-native';
import { LanguageContext } from '../LanguageContext';
import { lessonsData } from '../lessonsData';

const C = {
  primary: '#8AC1DF',
  primaryMid: '#8AC1DF',
  background: '#F7FBFE',
  titleText: '#23404F',
  bodyText: '#4E6978',
  secondaryText: '#7F9AA8',
  white: '#FFFFFF',
  border: '#D9EAF4',
};

const LESSON_LABEL = { ru: 'Лекция', kz: 'Сабақ', en: 'Lesson' };

export default function LessonDetailScreen({ route, navigation }) {
  const { lessonId } = route.params;
  const { language } = useContext(LanguageContext);
  const lesson = lessonsData.find(l => l.id === lessonId);

  const getTitle   = () => language === 'kz' ? lesson?.titleKz   : language === 'en' ? (lesson?.titleEn   || lesson?.titleRu)   : lesson?.titleRu;
  const getContent = () => language === 'kz' ? lesson?.contentKz : language === 'en' ? (lesson?.contentEn || lesson?.contentRu) : lesson?.contentRu;

  useEffect(() => {
    navigation.setOptions({ title: LESSON_LABEL[language] || 'Лекция' });
  }, [language]);

  if (!lesson) return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: C.background }}>
      <Text style={{ color: C.secondaryText, fontSize: 15 }}>
        {language === 'en' ? 'Lesson not found' : language === 'kz' ? 'Сабақ табылмады' : 'Урок не найден'}
      </Text>
    </View>
  );

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.content}>

        {/* Hero image */}
        {lesson.image && (
          <Image
            source={{ uri: lesson.image }}
            style={styles.heroImage}
            resizeMode="cover"
          />
        )}

        {/* Card with text */}
        <View style={styles.card}>
          <Text style={styles.title}>{getTitle()}</Text>
          <Text style={styles.contentText}>{getContent()}</Text>
        </View>

      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container:   { flex: 1, backgroundColor: C.background },
  content:     { maxWidth: 448, width: '100%', alignSelf: 'center', padding: 16, paddingBottom: 32 },
  heroImage: {
    width: '100%',
    height: 200,
    borderRadius: 18,
    marginBottom: 14,
    backgroundColor: C.border,
  },
  card: {
    backgroundColor: C.white, borderRadius: 20, padding: 24,
    borderWidth: 1, borderColor: C.border,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.04, shadowRadius: 10, elevation: 2,
  },
  title:       { fontSize: 22, fontWeight: '800', color: C.titleText, marginBottom: 18, letterSpacing: -0.3 },
  contentText: { fontSize: 15, color: C.bodyText, lineHeight: 25 },
});