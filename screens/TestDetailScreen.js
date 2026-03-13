import React, { useState, useContext, useRef } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, StyleSheet, Animated,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Ionicons } from '@expo/vector-icons';
import { LanguageContext } from '../LanguageContext';
import { KOP25_QUESTIONS, ANSWER_OPTIONS, getKOP25Result } from '../TestData';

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
    question: 'Вопрос',
    of: 'из',
    next: 'Далее',
    back: 'Назад',
    submit: 'Завершить тест',
    result: 'Ваш результат',
    score: 'Сумма баллов',
    outOf: 'из 150',
    interpretation: 'Интерпретация',
    retake: 'Пройти заново',
    exit: 'Выйти',
    notAnswered: 'Выберите один из вариантов, чтобы продолжить',
    progress: 'Прогресс',
    cop25: 'КОП-25',
    subtitle: 'Количественная оценка приверженности к лечению',
  },
  kz: {
    question: 'Сұрақ',
    of: '/',
    next: 'Келесі',
    back: 'Артқа',
    submit: 'Тестті аяқтау',
    result: 'Сіздің нәтижеңіз',
    score: 'Жалпы балл',
    outOf: '150-ден',
    interpretation: 'Интерпретация',
    retake: 'Қайта өту',
    exit: 'Шығу',
    notAnswered: 'Жалғастыру үшін жауап таңдаңыз',
    progress: 'Прогресс',
    cop25: 'КОП-25',
    subtitle: 'Емге адалдықты сандық бағалау',
  },
  en: {
    question: 'Question',
    of: 'of',
    next: 'Next',
    back: 'Back',
    submit: 'Finish test',
    result: 'Your result',
    score: 'Total score',
    outOf: 'out of 150',
    interpretation: 'Interpretation',
    retake: 'Retake test',
    exit: 'Exit',
    notAnswered: 'Please select an answer to continue',
    progress: 'Progress',
    cop25: 'CAS-25',
    subtitle: 'Quantitative assessment of treatment adherence',
  },
};

export default function TestDetailScreen({ navigation }) {
  const { language } = useContext(LanguageContext);
  const ui = UI_TEXT[language] || UI_TEXT.ru;

  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showError, setShowError] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [totalScore, setTotalScore] = useState(0);

  const progress = ((currentIndex) / KOP25_QUESTIONS.length) * 100;
  const currentQ = KOP25_QUESTIONS[currentIndex];

  const getText = (q) => {
    if (language === 'kz') return q.textKz;
    if (language === 'en') return q.textEn;
    return q.textRu;
  };

  const getOptions = (type) => {
    const opts = ANSWER_OPTIONS[type] || ANSWER_OPTIONS.difficulty;
    if (language === 'kz') return opts.kz;
    if (language === 'en') return opts.en;
    return opts.ru;
  };

  const handleSelect = (score) => {
    setAnswers(prev => ({ ...prev, [currentQ.id]: score }));
    setShowError(false);
  };

  const handleNext = async () => {
    if (answers[currentQ.id] === undefined) {
      setShowError(true);
      return;
    }
    if (currentIndex < KOP25_QUESTIONS.length - 1) {
      setCurrentIndex(i => i + 1);
      setShowError(false);
    } else {
      const score = Object.values(answers).reduce((a, b) => a + b, 0);
      setTotalScore(score);
      setShowResult(true);
      try {
        const result = getKOP25Result(score, language);
        const entry = {
          testId: 'kop25', date: new Date().toISOString(),
          score, level: result.level, label: result.label,
        };
        const raw = await AsyncStorage.getItem('testHistory_kop25');
        const history = raw ? JSON.parse(raw) : [];
        history.unshift(entry);
        await AsyncStorage.setItem('testHistory_kop25', JSON.stringify(history.slice(0, 50)));
      } catch (_) {}
    }
  };

  const handleBack = () => {
    if (currentIndex > 0) {
      setCurrentIndex(i => i - 1);
      setShowError(false);
    } else {
      navigation.goBack();
    }
  };

  const handleRetake = () => {
    setAnswers({});
    setCurrentIndex(0);
    setShowResult(false);
    setShowError(false);
    setTotalScore(0);
  };

  if (showResult) {
    const result = getKOP25Result(totalScore, language);
    return (
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          <View style={[styles.resultCard, { borderTopColor: result.color }]}>
            <View style={[styles.resultIconCircle, { backgroundColor: result.color + '22' }]}>
              <Ionicons
                name={result.level === 'high' ? 'trophy' : result.level === 'medium' ? 'trending-up' : 'alert-circle'}
                size={44}
                color={result.color}
              />
            </View>
            <Text style={styles.resultTitle}>{ui.result}</Text>
            <View style={[styles.scoreBadge, { backgroundColor: result.color }]}>
              <Text style={styles.scoreValue}>{totalScore}</Text>
              <Text style={styles.scoreOut}>{ui.outOf}</Text>
            </View>
            <View style={styles.scoreBarBg}>
              <View style={[styles.scoreBarFill, { width: `${(totalScore / 150) * 100}%`, backgroundColor: result.color }]} />
            </View>
            <View style={[styles.levelBadge, { backgroundColor: result.color + '18' }]}>
              <Text style={[styles.levelLabel, { color: result.color }]}>{result.label}</Text>
            </View>
          </View>

          <View style={styles.interpretCard}>
            <View style={styles.interpretHeader}>
              <Ionicons name="information-circle-outline" size={20} color={COLORS.primaryMid} />
              <Text style={styles.interpretTitle}>{ui.interpretation}</Text>
            </View>
            <Text style={styles.interpretText}>{result.desc}</Text>
          </View>

          {/* Scale reference */}
          <View style={styles.scaleCard}>
            {[
              { range: '25–58', label: language === 'ru' ? 'Низкая' : language === 'kz' ? 'Төмен' : 'Low', color: '#E57373' },
              { range: '59–107', label: language === 'ru' ? 'Средняя' : language === 'kz' ? 'Орташа' : 'Medium', color: '#FFB74D' },
              { range: '108–150', label: language === 'ru' ? 'Высокая' : language === 'kz' ? 'Жоғары' : 'High', color: '#4CAF50' },
            ].map((item) => (
              <View key={item.range} style={styles.scaleRow}>
                <View style={[styles.scaleDot, { backgroundColor: item.color }]} />
                <Text style={styles.scaleRange}>{item.range}</Text>
                <Text style={[styles.scaleLabel, totalScore >= parseInt(item.range) && { fontWeight: '700', color: item.color }]}>
                  {item.label}
                </Text>
              </View>
            ))}
          </View>

          <View style={styles.resultButtons}>
            <TouchableOpacity style={styles.retakeButton} onPress={handleRetake} activeOpacity={0.85}>
              <Ionicons name="refresh" size={18} color={COLORS.primary} />
              <Text style={styles.retakeText}>{ui.retake}</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.exitButton} onPress={() => navigation.goBack()} activeOpacity={0.85}>
              <Text style={styles.exitText}>{ui.exit}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    );
  }

  const options = getOptions(currentQ.type);
  const selectedAnswer = answers[currentQ.id];

  return (
    <View style={styles.container}>
      {/* Header Progress */}
      <View style={styles.headerProgress}>
        <View style={styles.progressInfo}>
          <Text style={styles.progressLabel}>{ui.progress}</Text>
          <Text style={styles.progressCount}>{currentIndex + 1} {ui.of} {KOP25_QUESTIONS.length}</Text>
        </View>
        <View style={styles.progressBarBg}>
          <View style={[styles.progressBarFill2, { width: `${((currentIndex + 1) / KOP25_QUESTIONS.length) * 100}%` }]} />
        </View>
      </View>

      <ScrollView style={styles.scrollArea} showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          {/* Question number chip */}
          <View style={styles.qChip}>
            <Text style={styles.qChipText}>{ui.question} {currentIndex + 1}</Text>
          </View>

          {/* Question */}
          <View style={styles.questionCard}>
            <Text style={styles.questionText}>{getText(currentQ)}</Text>
          </View>

          {/* Options */}
          <View style={styles.optionsContainer}>
            {options.map((option, idx) => {
              const score = idx + 1;
              const isSelected = selectedAnswer === score;
              return (
                <TouchableOpacity
                  key={idx}
                  style={[
                    styles.optionRow,
                    isSelected && styles.optionRowSelected,
                  ]}
                  onPress={() => handleSelect(score)}
                  activeOpacity={0.75}
                >
                  <View style={[styles.optionCircle, isSelected && styles.optionCircleSelected]}>
                    {isSelected && <View style={styles.optionDot} />}
                  </View>
                  <Text style={[styles.optionText, isSelected && styles.optionTextSelected]}>
                    {option}
                  </Text>
                  <View style={[styles.scorePill, isSelected && styles.scorePillSelected]}>
                    <Text style={[styles.scoreNum, isSelected && styles.scoreNumSelected]}>{score}</Text>
                  </View>
                </TouchableOpacity>
              );
            })}
          </View>

          {showError && (
            <View style={styles.errorBanner}>
              <Ionicons name="alert-circle-outline" size={16} color={COLORS.orange} />
              <Text style={styles.errorText}>{ui.notAnswered}</Text>
            </View>
          )}
        </View>
      </ScrollView>

      {/* Navigation Buttons */}
      <View style={styles.navButtons}>
        <TouchableOpacity style={styles.backBtn} onPress={handleBack} activeOpacity={0.8}>
          <Ionicons name="chevron-back" size={20} color={COLORS.primaryMid} />
          <Text style={styles.backBtnText}>{ui.back}</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.nextBtn} onPress={handleNext} activeOpacity={0.85}>
          <Text style={styles.nextBtnText}>
            {currentIndex === KOP25_QUESTIONS.length - 1 ? ui.submit : ui.next}
          </Text>
          <Ionicons
            name={currentIndex === KOP25_QUESTIONS.length - 1 ? 'checkmark' : 'chevron-forward'}
            size={20}
            color={COLORS.white}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  content: { maxWidth: 448, width: '100%', alignSelf: 'center', padding: 16, paddingBottom: 24 },
  scrollArea: { flex: 1 },

  // Header progress
  headerProgress: {
    backgroundColor: COLORS.white,
    paddingHorizontal: 20,
    paddingTop: 14,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  progressInfo: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  progressLabel: { fontSize: 12, color: COLORS.secondaryText, fontWeight: '500' },
  progressCount: { fontSize: 12, fontWeight: '700', color: COLORS.primaryMid },
  progressBarBg: { height: 6, backgroundColor: COLORS.accentLight, borderRadius: 3 },
  progressBarFill2: { height: '100%', backgroundColor: COLORS.primaryMid, borderRadius: 3 },

  // Question
  qChip: {
    alignSelf: 'flex-start',
    backgroundColor: COLORS.accentLight,
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 6,
    marginBottom: 14,
    marginTop: 8,
  },
  qChipText: { fontSize: 12, fontWeight: '700', color: COLORS.primaryMid, letterSpacing: 0.5 },
  questionCard: {
    backgroundColor: COLORS.white,
    borderRadius: 18,
    padding: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  questionText: { fontSize: 15, color: COLORS.titleText, lineHeight: 24, fontWeight: '500' },

  // Options
  optionsContainer: { gap: 10, marginBottom: 12 },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: 14,
    padding: 14,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    gap: 12,
  },
  optionRowSelected: {
    borderColor: COLORS.primaryMid,
    backgroundColor: '#EEF7F8',
  },
  optionCircle: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: COLORS.border,
    justifyContent: 'center',
    alignItems: 'center',
  },
  optionCircleSelected: { borderColor: COLORS.primaryMid },
  optionDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: COLORS.primaryMid },
  optionText: { flex: 1, fontSize: 14, color: COLORS.bodyText, lineHeight: 20 },
  optionTextSelected: { color: COLORS.titleText, fontWeight: '600' },
  scorePill: {
    width: 26,
    height: 26,
    borderRadius: 8,
    backgroundColor: COLORS.accentLight,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scorePillSelected: { backgroundColor: COLORS.primaryMid },
  scoreNum: { fontSize: 12, fontWeight: '700', color: COLORS.secondaryText },
  scoreNumSelected: { color: COLORS.white },

  // Error
  errorBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#FEF0EA',
    borderRadius: 10,
    padding: 12,
    borderWidth: 1,
    borderColor: '#FDDBC8',
  },
  errorText: { fontSize: 13, color: COLORS.orange, flex: 1 },

  // Nav buttons
  navButtons: {
    flexDirection: 'row',
    gap: 12,
    padding: 16,
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  backBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 18,
    paddingVertical: 14,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: COLORS.primaryMid,
    gap: 6,
  },
  backBtnText: { fontSize: 15, color: COLORS.primaryMid, fontWeight: '600' },
  nextBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.primaryMid,
    borderRadius: 14,
    paddingVertical: 14,
    gap: 8,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 4,
  },
  nextBtnText: { fontSize: 16, fontWeight: '700', color: COLORS.white },

  // Result screen
  resultCard: {
    backgroundColor: COLORS.white,
    borderRadius: 20,
    padding: 24,
    alignItems: 'center',
    marginBottom: 14,
    borderTopWidth: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 3,
  },
  resultIconCircle: {
    width: 90,
    height: 90,
    borderRadius: 45,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  resultTitle: { fontSize: 20, fontWeight: '800', color: COLORS.titleText, marginBottom: 16 },
  scoreBadge: {
    flexDirection: 'row',
    alignItems: 'baseline',
    paddingHorizontal: 24,
    paddingVertical: 10,
    borderRadius: 50,
    gap: 6,
    marginBottom: 16,
  },
  scoreValue: { fontSize: 32, fontWeight: '800', color: COLORS.white },
  scoreOut: { fontSize: 14, color: 'rgba(255,255,255,0.8)', fontWeight: '500' },
  scoreBarBg: { width: '100%', height: 8, backgroundColor: '#F0F0F0', borderRadius: 4, marginBottom: 16 },
  scoreBarFill: { height: '100%', borderRadius: 4 },
  levelBadge: {
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
  },
  levelLabel: { fontSize: 15, fontWeight: '700' },

  interpretCard: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 18,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  interpretHeader: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 10 },
  interpretTitle: { fontSize: 15, fontWeight: '700', color: COLORS.titleText },
  interpretText: { fontSize: 14, color: COLORS.bodyText, lineHeight: 22 },

  scaleCard: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 16,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: 10,
  },
  scaleRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  scaleDot: { width: 12, height: 12, borderRadius: 6 },
  scaleRange: { fontSize: 13, color: COLORS.secondaryText, width: 70 },
  scaleLabel: { fontSize: 14, color: COLORS.bodyText },

  resultButtons: { flexDirection: 'row', gap: 12, marginBottom: 32 },
  retakeButton: {
    flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    paddingVertical: 14, borderRadius: 14, borderWidth: 1.5, borderColor: COLORS.primary, gap: 8,
  },
  retakeText: { fontSize: 15, fontWeight: '600', color: COLORS.primary },
  exitButton: {
    flex: 1, alignItems: 'center', justifyContent: 'center',
    paddingVertical: 14, borderRadius: 14, backgroundColor: COLORS.primary,
    shadowColor: COLORS.primary, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8, elevation: 4,
  },
  exitText: { fontSize: 15, fontWeight: '700', color: COLORS.white },
});