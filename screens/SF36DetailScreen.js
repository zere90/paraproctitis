import React, { useState, useContext } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, StyleSheet, Alert,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Ionicons } from '@expo/vector-icons';
import { LanguageContext } from '../LanguageContext';
import { SF36_QUESTIONS, SF36_OPTIONS, getSF36Score, getSF36Result } from '../SF36Data';

const C = {
  primary: '#8AC1DF', primaryMid: '#8AC1DF', primarySoft: '#6FAFD1',
  accentLight: '#EAF4FB', background: '#F7FBFE', titleText: '#23404F',
  bodyText: '#23404F', secondaryText: '#7F9AA8', orange: '#F08A5D',
  white: '#FFFFFF', border: '#D9EAF4',
};

const UI = {
  ru: {
    title: 'Опросник SF-36', question: 'Вопрос', of: 'из', next: 'Далее',
    back: 'Назад', finish: 'Завершить', result: 'Ваш результат',
    score: 'Итоговый балл', retake: 'Пройти снова', exit: 'Выйти',
    unanswered: 'Пожалуйста, выберите ответ', saving: 'Результат сохранён',
    scale: 'Шкала оценки', low: '0–49%: Снижено', mid: '50–74%: Умеренно', high: '75–100%: Высокое',
  },
  kz: {
    title: 'SF-36 сауалнамасы', question: 'Сұрақ', of: '/', next: 'Келесі',
    back: 'Артқа', finish: 'Аяқтау', result: 'Сіздің нәтижеңіз',
    score: 'Жалпы балл', retake: 'Қайта тапсыру', exit: 'Шығу',
    unanswered: 'Жауап таңдаңыз', saving: 'Нәтиже сақталды',
    scale: 'Бағалау шкаласы', low: '0–49%: Төмен', mid: '50–74%: Орташа', high: '75–100%: Жоғары',
  },
  en: {
    title: 'SF-36 Questionnaire', question: 'Question', of: 'of', next: 'Next',
    back: 'Back', finish: 'Finish', result: 'Your result',
    score: 'Total score', retake: 'Retake', exit: 'Exit',
    unanswered: 'Please select an answer', saving: 'Result saved',
    scale: 'Score scale', low: '0–49%: Reduced', mid: '50–74%: Moderate', high: '75–100%: High',
  },
};

export default function SF36DetailScreen({ navigation }) {
  const { language } = useContext(LanguageContext);
  const ui = UI[language] || UI.ru;

  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showResult, setShowResult] = useState(false);
  const [showError, setShowError] = useState(false);
  const [scoreData, setScoreData] = useState(null);

  const total = SF36_QUESTIONS.length;
  const q = SF36_QUESTIONS[current];
  const opts = SF36_OPTIONS[q?.type];
  const labels = opts?.[language] || opts?.ru || [];
  const selected = answers[q?.id];

  const handleSelect = (idx) => {
    setAnswers(prev => ({ ...prev, [q.id]: idx }));
    setShowError(false);
  };

  const handleNext = () => {
    if (selected === undefined) { setShowError(true); return; }
    if (current < total - 1) {
      setCurrent(c => c + 1);
      setShowError(false);
    } else {
      finishTest();
    }
  };

  const finishTest = async () => {
    const data = getSF36Score(answers);
    const result = getSF36Result(data.percent, language);
    setScoreData({ ...data, result });
    setShowResult(true);
    try {
      const entry = {
        testId: 'sf36',
        date: new Date().toISOString(),
        percent: data.percent,
        level: result.level,
        label: result.label,
      };
      const raw = await AsyncStorage.getItem('testHistory_sf36');
      const history = raw ? JSON.parse(raw) : [];
      history.unshift(entry);
      await AsyncStorage.setItem('testHistory_sf36', JSON.stringify(history.slice(0, 50)));
    } catch (_) {}
  };

  const retake = () => {
    setAnswers({});
    setCurrent(0);
    setShowResult(false);
    setScoreData(null);
    setShowError(false);
  };

  const progress = (current + (selected !== undefined ? 1 : 0)) / total;

  // --- Result screen ---
  if (showResult && scoreData) {
    const { percent, result } = scoreData;
    return (
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          <View style={[styles.resultCard, { borderTopColor: result.color }]}>
            <View style={[styles.resultIconCircle, { backgroundColor: result.color + '22' }]}>
              <Ionicons
                name={result.level === 'high' ? 'trophy' : result.level === 'medium' ? 'trending-up' : 'alert-circle'}
                size={36} color={result.color}
              />
            </View>
            <Text style={styles.resultTitle}>{ui.result}</Text>
            <View style={[styles.scoreBadge, { backgroundColor: result.color }]}>
              <Text style={styles.scoreBadgeText}>{percent}%</Text>
            </View>
            <View style={styles.scoreBar}>
              <View style={[styles.scoreBarFill, { width: `${percent}%`, backgroundColor: result.color }]} />
            </View>
            <View style={[styles.levelBadge, { backgroundColor: result.color + '18' }]}>
              <Text style={[styles.levelLabel, { color: result.color }]}>{result.label}</Text>
            </View>
            <Text style={styles.interpretText}>{result.desc}</Text>
          </View>

          <View style={styles.scaleCard}>
            <Text style={styles.scaleTitle}>{ui.scale}</Text>
            {[
              { label: ui.low, color: '#E57373' },
              { label: ui.mid, color: '#FFB74D' },
              { label: ui.high, color: '#4CAF50' },
            ].map((row, i) => (
              <View key={i} style={styles.scaleRow}>
                <View style={[styles.scaleDot, { backgroundColor: row.color }]} />
                <Text style={styles.scaleLabel}>{row.label}</Text>
              </View>
            ))}
          </View>

          <View style={styles.resultButtons}>
            <TouchableOpacity style={[styles.btn, { backgroundColor: C.accentLight }]} onPress={retake} activeOpacity={0.85}>
              <Ionicons name="refresh" size={18} color={C.primaryMid} />
              <Text style={[styles.btnText, { color: C.primaryMid }]}>{ui.retake}</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.btn, { backgroundColor: C.primary }]} onPress={() => navigation.goBack()} activeOpacity={0.85}>
              <Ionicons name="exit-outline" size={18} color={C.white} />
              <Text style={[styles.btnText, { color: C.white }]}>{ui.exit}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    );
  }

  // --- Question screen ---
  return (
    <View style={styles.container}>
      {/* Progress bar */}
      <View style={styles.progressWrap}>
        <View style={styles.progressBg}>
          <View style={[styles.progressFill, { width: `${progress * 100}%` }]} />
        </View>
        <Text style={styles.progressText}>{ui.question} {current + 1} {ui.of} {total}</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {showError && (
          <View style={styles.errorBanner}>
            <Ionicons name="alert-circle" size={16} color="#E53935" />
            <Text style={styles.errorText}>{ui.unanswered}</Text>
          </View>
        )}

        <View style={styles.questionCard}>
          <Text style={styles.questionText}>
            {language === 'kz' ? q.textKz : language === 'en' ? q.textEn : q.textRu}
          </Text>
        </View>

        <View style={styles.optionsWrap}>
          {labels.map((label, i) => {
            const isSelected = selected === i;
            return (
              <TouchableOpacity
                key={i}
                style={[styles.optionRow, isSelected && styles.optionRowSelected]}
                onPress={() => handleSelect(i)}
                activeOpacity={0.85}
              >
                <View style={[styles.radio, isSelected && styles.radioSelected]}>
                  {isSelected && <View style={styles.radioDot} />}
                </View>
                <Text style={[styles.optionText, isSelected && styles.optionTextSelected]}>{label}</Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>

      {/* Navigation buttons */}
      <View style={styles.navRow}>
        {current > 0 ? (
          <TouchableOpacity style={styles.backBtn} onPress={() => { setCurrent(c => c - 1); setShowError(false); }} activeOpacity={0.85}>
            <Ionicons name="chevron-back" size={20} color={C.primaryMid} />
            <Text style={styles.backBtnText}>{ui.back}</Text>
          </TouchableOpacity>
        ) : <View style={{ flex: 1 }} />}

        <TouchableOpacity style={styles.nextBtn} onPress={handleNext} activeOpacity={0.85}>
          <Text style={styles.nextBtnText}>{current === total - 1 ? ui.finish : ui.next}</Text>
          <Ionicons name={current === total - 1 ? 'checkmark' : 'chevron-forward'} size={20} color={C.white} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: C.background },
  scrollContent: { padding: 16, paddingBottom: 8 },
  content: { maxWidth: 448, width: '100%', alignSelf: 'center', padding: 16, paddingBottom: 32 },

  progressWrap: { backgroundColor: C.white, paddingHorizontal: 16, paddingTop: 14, paddingBottom: 12, borderBottomWidth: 1, borderBottomColor: C.border },
  progressBg: { height: 8, backgroundColor: C.accentLight, borderRadius: 4, overflow: 'hidden', marginBottom: 8 },
  progressFill: { height: '100%', backgroundColor: C.primarySoft, borderRadius: 4 },
  progressText: { fontSize: 13, color: C.secondaryText, fontWeight: '600', textAlign: 'center' },

  errorBanner: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFEBEE', borderRadius: 12, padding: 12, marginBottom: 12, gap: 8 },
  errorText: { color: '#E53935', fontSize: 14, fontWeight: '500' },

  questionCard: { backgroundColor: C.white, borderRadius: 20, padding: 20, marginBottom: 16, borderWidth: 1, borderColor: C.border, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.04, shadowRadius: 8, elevation: 2 },
  questionText: { fontSize: 16, color: C.titleText, fontWeight: '700', lineHeight: 24 },

  optionsWrap: { gap: 10, marginBottom: 16 },
  optionRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: C.white, borderRadius: 14, padding: 14, borderWidth: 1.5, borderColor: C.border, gap: 12 },
  optionRowSelected: { borderColor: C.primaryMid, backgroundColor: C.accentLight },
  radio: { width: 22, height: 22, borderRadius: 11, borderWidth: 2, borderColor: C.border, justifyContent: 'center', alignItems: 'center' },
  radioSelected: { borderColor: C.primaryMid },
  radioDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: C.primaryMid },
  optionText: { flex: 1, fontSize: 14, color: C.bodyText, fontWeight: '500' },
  optionTextSelected: { color: C.titleText, fontWeight: '700' },

  navRow: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 14, backgroundColor: C.white, borderTopWidth: 1, borderTopColor: C.border, gap: 12 },
  backBtn: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 14, borderRadius: 14, borderWidth: 1.5, borderColor: C.primaryMid, gap: 6 },
  backBtnText: { color: C.primaryMid, fontWeight: '700', fontSize: 15 },
  nextBtn: { flex: 2, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 14, borderRadius: 14, backgroundColor: C.primary, gap: 6 },
  nextBtnText: { color: C.white, fontWeight: '700', fontSize: 15 },

  // Result styles
  resultCard: { backgroundColor: C.white, borderRadius: 20, padding: 24, marginBottom: 16, borderTopWidth: 4, alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.06, shadowRadius: 10, elevation: 3 },
  resultIconCircle: { width: 80, height: 80, borderRadius: 40, justifyContent: 'center', alignItems: 'center', marginBottom: 16 },
  resultTitle: { fontSize: 20, fontWeight: '800', color: C.titleText, marginBottom: 16 },
  scoreBadge: { paddingHorizontal: 28, paddingVertical: 10, borderRadius: 20, marginBottom: 14 },
  scoreBadgeText: { color: C.white, fontSize: 28, fontWeight: '900' },
  scoreBar: { width: '100%', height: 12, backgroundColor: C.accentLight, borderRadius: 6, overflow: 'hidden', marginBottom: 16 },
  scoreBarFill: { height: '100%', borderRadius: 6 },
  levelBadge: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, marginBottom: 14 },
  levelLabel: { fontSize: 15, fontWeight: '700' },
  interpretText: { fontSize: 14, color: C.bodyText, lineHeight: 22, textAlign: 'center' },

  scaleCard: { backgroundColor: C.white, borderRadius: 16, padding: 16, marginBottom: 20, borderWidth: 1, borderColor: C.border },
  scaleTitle: { fontSize: 14, fontWeight: '700', color: C.titleText, marginBottom: 12 },
  scaleRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 8 },
  scaleDot: { width: 10, height: 10, borderRadius: 5 },
  scaleLabel: { fontSize: 13, color: C.bodyText },

  resultButtons: { flexDirection: 'row', gap: 12 },
  btn: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 14, borderRadius: 14, gap: 8 },
  btnText: { fontWeight: '700', fontSize: 15 },
});