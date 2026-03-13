import React, { useContext, useState, useEffect, useCallback } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import {
  View, Text, ScrollView, TouchableOpacity, StyleSheet, RefreshControl,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LanguageContext } from '../LanguageContext';
import AsyncStorage from '@react-native-async-storage/async-storage';

const COLORS = {
  primary: '#8AC1DF',
  primaryMid: '#8AC1DF',
  primarySoft: '#6FAFD1',
  accentLight: '#EAF4FB',
  background: '#F7FBFE',
  titleText: '#23404F',
  bodyText: '#23404F',
  secondaryText: '#7F9AA8',
  orange: '#F08A5D',
  white: '#FFFFFF',
  border: '#D9EAF4',
};

const UI_TEXT = {
  ru: {
    title: 'Тесты для самоконтроля',
    subtitle: 'Пройдите анкеты для оценки качества жизни',
    sf36Title: 'Опросник SF-36',
    sf36Sub: 'Оценка качества жизни',
    sf36Desc: 'Стандартизированный опросник из 36 вопросов для комплексной оценки физического и психического здоровья.',
    sf36Btn: 'Начать тест',
    sf36Questions: '36 вопросов',
    cop25Title: 'Анкета КОП-25',
    cop25Sub: 'Приверженность к лечению',
    cop25Desc: 'Количественная оценка приверженности пациента к назначенному лечению. 25 вопросов с выбором ответа.',
    cop25Btn: 'Пройти тест',
    cop25Questions: '25 вопросов',
    inApp: 'Внутри приложения',
    external: 'Внешняя ссылка',
    recommended: 'Рекомендуется',
    note: 'Результаты помогут отслеживать динамику восстановления и предоставить врачу актуальные данные.',
    error: 'Ошибка',
    linkError: 'Не удалось открыть ссылку',
    scoreRange: 'Шкала: 25–150 баллов',
    browser: 'Открывается в браузере',
    statsTitle: 'Статистика',
    noHistory: 'Тесты ещё не пройдены',
    kopLabel: 'КОП-25',
    sfLabel: 'SF-36',
    levelHigh: 'Высокий',
    levelMid: 'Средний',
    levelLow: 'Низкий',
  },
  kz: {
    title: 'Өзін-өзі бақылауға арналған тесттер',
    subtitle: 'Өмір сапасын бағалау үшін сауалнамаларды толтырыңыз',
    sf36Title: 'SF-36 сауалнамасы',
    sf36Sub: 'Өмір сапасын бағалау',
    sf36Desc: 'Дене және психикалық денсаулықты бағалауға арналған 36 сұрақтан тұратын стандартты сауалнама.',
    sf36Btn: 'Тестті бастау',
    sf36Questions: '36 сұрақ',
    cop25Title: 'КОП-25 анкетасы',
    cop25Sub: 'Емдеуге адалдық',
    cop25Desc: 'Науқастың тағайындалған емге адалдығын сандық бағалау. Жауап таңдауы бар 25 сұрақ.',
    cop25Btn: 'Тестті өту',
    cop25Questions: '25 сұрақ',
    inApp: 'Қосымша ішінде',
    external: 'Сыртқы сілтеме',
    recommended: 'Ұсынылады',
    note: 'Нәтижелер қалпына келу динамикасын бақылауға және дәрігерге өзекті деректерді ұсынуға көмектеседі.',
    error: 'Қате',
    linkError: 'Сілтемені ашу мүмкін болмады',
    scoreRange: 'Шкала: 25–150 балл',
    browser: 'Браузерде ашылады',
    statsTitle: 'Статистика',
    noHistory: 'Тесттер әлі өтілмеген',
    kopLabel: 'КОП-25',
    sfLabel: 'SF-36',
    levelHigh: 'Жоғары',
    levelMid: 'Орташа',
    levelLow: 'Төмен',
  },
  en: {
    title: 'Self-assessment tests',
    subtitle: 'Complete questionnaires to evaluate your quality of life',
    sf36Title: 'SF-36 Questionnaire',
    sf36Sub: 'Quality of life assessment',
    sf36Desc: 'A standardized 36-question survey for comprehensive assessment of physical and mental health.',
    sf36Btn: 'Start test',
    sf36Questions: '36 questions',
    cop25Title: 'CAS-25 Questionnaire',
    cop25Sub: 'Treatment adherence',
    cop25Desc: 'Quantitative assessment of patient adherence to prescribed treatment. 25 questions with answer choices.',
    cop25Btn: 'Take test',
    cop25Questions: '25 questions',
    inApp: 'In-app',
    external: 'External link',
    recommended: 'Recommended',
    note: 'Results will help track recovery dynamics and provide your doctor with up-to-date data.',
    error: 'Error',
    linkError: 'Could not open link',
    scoreRange: 'Scale: 25–150 points',
    browser: 'Opens in browser',
    statsTitle: 'Statistics',
    noHistory: 'No tests completed yet',
    kopLabel: 'KOP-25',
    sfLabel: 'SF-36',
    levelHigh: 'High',
    levelMid: 'Moderate',
    levelLow: 'Low',
  },
};

const LEVEL_COLORS = { high: '#4CAF50', medium: '#FFB74D', low: '#E57373' };

function formatDate(iso, language) {
  const d = new Date(iso);
  const day = String(d.getDate()).padStart(2, '0');
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const year = d.getFullYear();
  const h = String(d.getHours()).padStart(2, '0');
  const m = String(d.getMinutes()).padStart(2, '0');
  return `${day}.${month}.${year} ${h}:${m}`;
}

export default function TestsScreen({ navigation }) {
  const { language } = useContext(LanguageContext);
  const ui = UI_TEXT[language] || UI_TEXT.ru;
  const [history, setHistory] = useState([]);
  const [refreshing, setRefreshing] = useState(false);

  const loadHistory = useCallback(async () => {
    try {
      const [raw1, raw2] = await Promise.all([
        AsyncStorage.getItem('testHistory_kop25'),
        AsyncStorage.getItem('testHistory_sf36'),
      ]);
      const kop = raw1 ? JSON.parse(raw1) : [];
      const sf = raw2 ? JSON.parse(raw2) : [];
      const all = [...kop, ...sf].sort((a, b) => new Date(b.date) - new Date(a.date));
      setHistory(all);
    } catch (_) {}
  }, []);

  useEffect(() => { loadHistory(); }, [language]);
  useFocusEffect(useCallback(() => { loadHistory(); }, [loadHistory]));

  const onRefresh = async () => {
    setRefreshing(true);
    await loadHistory();
    setRefreshing(false);
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false} refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={COLORS.primaryMid} />}>
      <View style={styles.content}>

        {/* History */}
        <View style={styles.historyCard}>
          <View style={styles.historyHeader}>
            <Ionicons name="bar-chart-outline" size={18} color={COLORS.primaryMid} />
            <Text style={styles.historyTitle}>{ui.statsTitle}</Text>
          </View>
          {history.length === 0 ? (
            <Text style={styles.noHistory}>{ui.noHistory}</Text>
          ) : (
            history.slice(0, 10).map((item, i) => {
              const isKop = item.testId === 'kop25';
              const color = LEVEL_COLORS[item.level] || COLORS.primarySoft;
              const scoreText = isKop ? `${item.score}/150` : `${item.percent}%`;
              const testLabel = isKop ? ui.kopLabel : ui.sfLabel;
              return (
                <View key={i} style={[styles.historyRow, i < Math.min(history.length, 10) - 1 && styles.historyBorder]}>
                  <View style={[styles.historyDot, { backgroundColor: color }]} />
                  <View style={styles.historyInfo}>
                    <Text style={styles.historyTestName}>{testLabel}</Text>
                    <Text style={styles.historyDate}>{formatDate(item.date, language)}</Text>
                  </View>
                  <View style={styles.historyScoreBox}>
                    <Text style={styles.historyScoreVal}>{scoreText}</Text>
                    <Text style={[styles.historyLevelText, { color }]}>
                      {item.level === 'high' ? ui.levelHigh : item.level === 'medium' ? ui.levelMid : ui.levelLow}
                    </Text>
                  </View>
                </View>
              );
            })
          )}
        </View>

        <View style={styles.headerCard}>
          <View style={styles.headerIconBox}>
            <Ionicons name="clipboard" size={34} color={COLORS.primaryMid} />
          </View>
          <Text style={styles.headerTitle}>{ui.title}</Text>
          <Text style={styles.headerSubtitle}>{ui.subtitle}</Text>
        </View>

        {/* КОП-25 in-app */}
        <View style={styles.testCard}>
          <View style={styles.cardTopRow}>
            <View style={[styles.iconBox, { backgroundColor: COLORS.accentLight }]}>
              <Ionicons name="list" size={28} color={COLORS.primarySoft} />
            </View>
            <View style={styles.cardBadges}>
              <View style={[styles.badge, { backgroundColor: COLORS.accentLight }]}>
                <Ionicons name="phone-portrait-outline" size={11} color={COLORS.primaryMid} />
                <Text style={[styles.badgeText, { color: COLORS.primaryMid }]}>{ui.inApp}</Text>
              </View>
              <View style={styles.qBadge}>
                <Ionicons name="help-circle-outline" size={11} color={COLORS.secondaryText} />
                <Text style={styles.qBadgeText}>{ui.cop25Questions}</Text>
              </View>
            </View>
          </View>
          <Text style={styles.testTitle}>{ui.cop25Title}</Text>
          <Text style={[styles.testSub, { color: COLORS.primarySoft }]}>{ui.cop25Sub}</Text>
          <Text style={styles.testDesc}>{ui.cop25Desc}</Text>
          <View style={styles.infoRow}>
            <Ionicons name="stats-chart-outline" size={13} color={COLORS.secondaryText} />
            <Text style={styles.infoText}>{ui.scoreRange}</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.recommendedRow}>
            <Ionicons name="checkmark-circle" size={16} color={COLORS.primarySoft} />
            <Text style={styles.recommendedText}>{ui.recommended}</Text>
          </View>
          <TouchableOpacity
            style={[styles.actionBtn, { backgroundColor: COLORS.primaryMid, shadowColor: COLORS.primary }]}
            onPress={() => navigation.navigate('TestDetail')}
            activeOpacity={0.85}
          >
            <Ionicons name="play" size={18} color={COLORS.white} />
            <Text style={styles.actionBtnText}>{ui.cop25Btn}</Text>
          </TouchableOpacity>
        </View>

        {/* SF-36 external */}
        <View style={styles.testCard}>
          <View style={styles.cardTopRow}>
            <View style={[styles.iconBox, { backgroundColor: '#EEF3FD' }]}>
              <Ionicons name="heart-half" size={28} color="#5C8EE6" />
            </View>
            <View style={styles.cardBadges}>
              <View style={[styles.badge, { backgroundColor: COLORS.accentLight }]}>
                <Ionicons name="phone-portrait-outline" size={11} color={COLORS.primaryMid} />
                <Text style={[styles.badgeText, { color: COLORS.primaryMid }]}>{ui.inApp}</Text>
              </View>
              <View style={styles.qBadge}>
                <Ionicons name="help-circle-outline" size={11} color={COLORS.secondaryText} />
                <Text style={styles.qBadgeText}>{ui.sf36Questions}</Text>
              </View>
            </View>
          </View>
          <Text style={styles.testTitle}>{ui.sf36Title}</Text>
          <Text style={[styles.testSub, { color: '#5C8EE6' }]}>{ui.sf36Sub}</Text>
          <Text style={styles.testDesc}>{ui.sf36Desc}</Text>
          <View style={styles.infoRow}>
            <Ionicons name="stats-chart-outline" size={13} color={COLORS.secondaryText} />
            <Text style={styles.infoText}>{ui.scoreRange}</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.recommendedRow}>
            <Ionicons name="checkmark-circle" size={16} color={COLORS.primarySoft} />
            <Text style={styles.recommendedText}>{ui.recommended}</Text>
          </View>
          <TouchableOpacity
            style={[styles.actionBtn, { backgroundColor: '#5C8EE6', shadowColor: '#5C8EE6' }]}
            onPress={() => navigation.navigate('SF36Detail')}
            activeOpacity={0.85}
          >
            <Ionicons name="play" size={18} color={COLORS.white} />
            <Text style={styles.actionBtnText}>{ui.sf36Btn}</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.noteCard}>
          <Ionicons name="information-circle-outline" size={20} color={COLORS.primaryMid} style={{ marginRight: 10, marginTop: 1 }} />
          <Text style={styles.noteText}>{ui.note}</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  content: { maxWidth: 448, width: '100%', alignSelf: 'center', padding: 16, paddingBottom: 32 },
  headerCard: {
    backgroundColor: COLORS.white, borderRadius: 20, padding: 24, alignItems: 'center', marginBottom: 16,
    borderWidth: 1, borderColor: COLORS.border,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.04, shadowRadius: 8, elevation: 2,
  },
  headerIconBox: { width: 68, height: 68, borderRadius: 20, backgroundColor: COLORS.accentLight, justifyContent: 'center', alignItems: 'center', marginBottom: 14 },
  headerTitle: { fontSize: 20, fontWeight: '800', color: COLORS.titleText, textAlign: 'center', marginBottom: 8 },
  headerSubtitle: { fontSize: 13, color: COLORS.secondaryText, textAlign: 'center', lineHeight: 19 },
  testCard: {
    backgroundColor: COLORS.white, borderRadius: 20, padding: 20, marginBottom: 14,
    borderWidth: 1, borderColor: COLORS.border,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.04, shadowRadius: 8, elevation: 2,
  },
  cardTopRow: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 14, gap: 12 },
  iconBox: { width: 56, height: 56, borderRadius: 16, justifyContent: 'center', alignItems: 'center' },
  cardBadges: { flex: 1, gap: 6, paddingTop: 4 },
  badge: { flexDirection: 'row', alignItems: 'center', gap: 4, alignSelf: 'flex-start', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },
  badgeText: { fontSize: 11, fontWeight: '700', letterSpacing: 0.3 },
  qBadge: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  qBadgeText: { fontSize: 12, color: COLORS.secondaryText },
  testTitle: { fontSize: 17, fontWeight: '700', color: COLORS.titleText, marginBottom: 4 },
  testSub: { fontSize: 13, fontWeight: '600', marginBottom: 10 },
  testDesc: { fontSize: 13, color: COLORS.bodyText, lineHeight: 20, marginBottom: 12 },
  infoRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  infoText: { fontSize: 12, color: COLORS.secondaryText },
  divider: { height: 1, backgroundColor: COLORS.border, marginVertical: 14 },
  recommendedRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 14 },
  recommendedText: { fontSize: 13, color: COLORS.primarySoft, fontWeight: '600' },
  actionBtn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    borderRadius: 14, paddingVertical: 14, gap: 8,
    shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.25, shadowRadius: 8, elevation: 4,
  },
  actionBtnText: { color: COLORS.white, fontSize: 16, fontWeight: '700' },
  noteCard: {
    flexDirection: 'row', alignItems: 'flex-start',
    backgroundColor: COLORS.accentLight, borderRadius: 14, padding: 16,
    borderWidth: 1, borderColor: COLORS.border, marginTop: 4,
  },
  noteText: { flex: 1, fontSize: 13, color: COLORS.bodyText, lineHeight: 19 },

  historyCard: {
    backgroundColor: COLORS.white, borderRadius: 20, padding: 16, marginBottom: 14,
    borderWidth: 1, borderColor: COLORS.border,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.04, shadowRadius: 8, elevation: 2,
  },
  historyHeader: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 12 },
  historyTitle: { fontSize: 15, fontWeight: '700', color: '#23404F' },
  noHistory: { fontSize: 13, color: '#7F9AA8', textAlign: 'center', paddingVertical: 8 },
  historyRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 10, gap: 10 },
  historyBorder: { borderBottomWidth: 1, borderBottomColor: COLORS.border },
  historyDot: { width: 10, height: 10, borderRadius: 5 },
  historyInfo: { flex: 1 },
  historyTestName: { fontSize: 14, fontWeight: '700', color: '#23404F' },
  historyDate: { fontSize: 12, color: '#7F9AA8', marginTop: 2 },
  historyScore: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 10 },
  historyScoreText: { fontSize: 13, fontWeight: '800', color: COLORS.titleText },
});