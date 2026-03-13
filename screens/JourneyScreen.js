import React, { useContext, useState, useEffect, useCallback } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, StyleSheet, Animated,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import { LanguageContext, translations } from '../LanguageContext';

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
  green: '#4CAF50',
  white: '#FFFFFF',
  border: '#D9EAF4',
};

// 10 stages × 3 tasks = 30 tasks total
// Each stage completion = +10% progress
const ALL_STAGES = [
  {
    stage: 0, progress: 0,
    titleRu: 'День 1–3: Первые шаги', titleKz: '1–3-күн: Алғашқы қадамдар', titleEn: 'Day 1–3: First Steps',
    tasks: [
      { ru: 'Выполните Упражнение 1 (стоя) — 10 повторений', kz: '1-жаттығуды (тұрып) орындаңыз — 10 рет', en: 'Do Exercise 1 (Standing) — 10 reps' },
      { ru: 'Выполните Упражнение 2 (сидя на стуле) — 10 повторений', kz: '2-жаттығуды (орындықта) орындаңыз — 10 рет', en: 'Do Exercise 2 (Chair Sitting) — 10 reps' },
      { ru: 'Запишите самочувствие в Дневник', kz: 'Өзіңіздің күйіңізді Дневникке жазыңыз', en: 'Log how you feel in the Diary' },
    ],
  },
  {
    stage: 1, progress: 10,
    titleRu: 'День 4–7: Привыкание', titleKz: '4–7-күн: Үйрену', titleEn: 'Day 4–7: Getting Used to It',
    tasks: [
      { ru: 'Выполните Упражнение 3 — подъём таза, 10 раз', kz: '3-жаттығу — жамбасты көтеру, 10 рет', en: 'Do Exercise 3 — Hip Lift, 10 reps' },
      { ru: 'Прочитайте Урок 1 «Что такое парапроктит»', kz: '1-сабақты оқыңыз «Парапроктит дегеніміз не»', en: 'Read Lesson 1 "What is paraproctitis"' },
      { ru: 'Пройдите тест КОП-25 в разделе Тесты', kz: 'Тесттер бөлімінде КОП-25 тестін тапсырыңыз', en: 'Take the KOP-25 test in the Tests section' },
    ],
  },
  {
    stage: 2, progress: 20,
    titleRu: 'Неделя 2: Разгон', titleKz: '2-апта: Жылдамдату', titleEn: 'Week 2: Building Up',
    tasks: [
      { ru: 'Выполните Упражнение 4 — подъём ног, 10 раз каждой', kz: '4-жаттығу — аяқты көтеру, әр аяқпен 10 рет', en: 'Do Exercise 4 — Leg Raises, 10 reps each leg' },
      { ru: 'Повторите Упражнение 3 второй раз за день', kz: '3-жаттығуды күні бойы екінші рет қайталаңыз', en: 'Repeat Exercise 3 a second time today' },
      { ru: 'Прочитайте Урок 2 «Уход после операции»', kz: '2-сабақты оқыңыз «Операциядан кейінгі күтім»', en: 'Read Lesson 2 "Post-operative Care"' },
    ],
  },
  {
    stage: 3, progress: 30,
    titleRu: 'Неделя 3: Укрепление', titleKz: '3-апта: Нығайту', titleEn: 'Week 3: Strengthening',
    tasks: [
      { ru: 'Выполните Упражнение 5 (ножницы) — 15 раз', kz: '5-жаттығуды (қайшы) — 15 рет орындаңыз', en: 'Do Exercise 5 (Scissors) — 15 reps' },
      { ru: 'Прочитайте Урок 3 «Диета при парапроктите»', kz: '3-сабақты оқыңыз «Парапроктиттегі диета»', en: 'Read Lesson 3 "Diet for Paraproctitis"' },
      { ru: 'Запишите результаты упражнений за неделю', kz: 'Апталық жаттығу нәтижелерін жазыңыз', en: 'Log your weekly exercise results' },
    ],
  },
  {
    stage: 4, progress: 40,
    titleRu: 'Неделя 4: Полный комплекс', titleKz: '4-апта: Толық кешен', titleEn: 'Week 4: Full Set',
    tasks: [
      { ru: 'Сделайте полный комплекс Упражнения 1–3 подряд', kz: '1–3 жаттығулардың толық кешенін қатарынан орындаңыз', en: 'Complete the full Exercise 1–3 set in a row' },
      { ru: 'Выполните Упражнение 6 (колени к животу) — 10 раз', kz: '6-жаттығуды (тізені іш жаққа) — 10 рет орындаңыз', en: 'Do Exercise 6 (Knees to Chest) — 10 reps' },
      { ru: 'Пройдите тест SF-36 в разделе Тесты', kz: 'Тесттер бөлімінде SF-36 тестін тапсырыңыз', en: 'Take the SF-36 test in the Tests section' },
    ],
  },
  {
    stage: 5, progress: 50,
    titleRu: 'Месяц 2: Половина пути!', titleKz: '2-ай: Жолдың жартысы!', titleEn: 'Month 2: Halfway There!',
    tasks: [
      { ru: 'Выполните Упражнение 7 (велосипед) — 20 оборотов', kz: '7-жаттығуды (велосипед) — 20 айналым орындаңыз', en: 'Do Exercise 7 (Bicycle) — 20 rotations' },
      { ru: 'Повторите полный комплекс Упражнения 1–7', kz: '1–7 жаттығулардың толық кешенін қайталаңыз', en: 'Repeat the full Exercise 1–7 set' },
      { ru: 'Прочитайте Урок 4 «Профилактика осложнений»', kz: '4-сабақты оқыңыз «Асқынуларды алдын алу»', en: 'Read Lesson 4 "Prevention of Complications"' },
    ],
  },
  {
    stage: 6, progress: 60,
    titleRu: 'Месяц 2–3: Наращивание', titleKz: '2–3-ай: Жүктемені арттыру', titleEn: 'Month 2–3: Increasing Load',
    tasks: [
      { ru: 'Выполните Упражнения 4 и 5 по 15 раз', kz: '4 және 5-жаттығуларды 15-тен орындаңыз', en: 'Do Exercises 4 and 5 — 15 reps each' },
      { ru: 'Посмотрите историю тестов и сравните результаты', kz: 'Тест тарихын қараңыз және нәтижелерді салыстырыңыз', en: 'View test history and compare results' },
      { ru: 'Запишите лучшее и худшее упражнение недели', kz: 'Аптаның ең жақсы және ең нашар жаттығуын жазыңыз', en: 'Write down your best and hardest exercise of the week' },
    ],
  },
  {
    stage: 7, progress: 70,
    titleRu: 'Месяц 3: Двойная нагрузка', titleKz: '3-ай: Қос жүктеме', titleEn: 'Month 3: Double Load',
    tasks: [
      { ru: 'Сделайте полный комплекс дважды — утром и вечером', kz: 'Толық кешенді екі рет орындаңыз — таңертен және кешке', en: 'Do the full set twice — morning and evening' },
      { ru: 'Пройдите оба теста: КОП-25 и SF-36', kz: 'Екі тестті де тапсырыңыз: КОП-25 және SF-36', en: 'Complete both tests: KOP-25 and SF-36' },
      { ru: 'Прочитайте Урок 5 «Лечебная гимнастика»', kz: '5-сабақты оқыңыз «Емдік гимнастика»', en: 'Read Lesson 5 "Therapeutic Gymnastics"' },
    ],
  },
  {
    stage: 8, progress: 80,
    titleRu: 'Финальный этап: Закрепление', titleKz: 'Соңғы кезең: Бекіту', titleEn: 'Final Stage: Consolidation',
    tasks: [
      { ru: 'Увеличьте Упражнение 7 (велосипед) до 30 повторений', kz: '7-жаттығуды (велосипед) 30 қайталауға дейін арттырыңыз', en: 'Increase Exercise 7 (Bicycle) to 30 reps' },
      { ru: 'Выполните Упражнения 5 и 6 по 20 раз', kz: '5 және 6-жаттығуларды 20-дан орындаңыз', en: 'Do Exercises 5 and 6 — 20 reps each' },
      { ru: 'Отметьте в Дневнике изменения с начала реабилитации', kz: 'Дневникте оңалту басынан бері өзгерістерді белгілеңіз', en: 'Note in Diary the changes since rehab started' },
    ],
  },
  {
    stage: 9, progress: 90,
    titleRu: '🎉 Финиш: Вы справились!', titleKz: '🎉 Финиш: Сіз жеңдіңіз!', titleEn: '🎉 Finish: You Did It!',
    tasks: [
      { ru: 'Выполните финальный полный комплекс Упражнения 1–7', kz: '1–7 жаттығулардың қорытынды толық кешенін орындаңыз', en: 'Complete the final full Exercise 1–7 set' },
      { ru: 'Пройдите финальный тест SF-36 и сохраните результат', kz: 'SF-36 қорытынды тестін тапсырып, нәтижені сақтаңыз', en: 'Take the final SF-36 test and save the result' },
      { ru: 'Напишите финальную заметку в Дневник — путь завершён!', kz: 'Дневникке қорытынды жазба жазыңыз — жол аяқталды!', en: 'Write a final note in your Diary — the journey is complete!' },
    ],
  },
];

export default function JourneyScreen() {
  const { language } = useContext(LanguageContext);
  const t = translations[language];

  const [checked, setChecked]     = useState({});   // { 'stage_taskIdx': true/false }
  const [currentStage, setCurrentStage] = useState(0);

  // Load saved state
  useFocusEffect(useCallback(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem('journeyChecked');
        const data = raw ? JSON.parse(raw) : {};
        setChecked(data);

        // Derive current stage: last stage where NOT all tasks are done
        let activeStage = 0;
        for (let s = 0; s < ALL_STAGES.length; s++) {
          const allDone = ALL_STAGES[s].tasks.every((_, i) => data[`${s}_${i}`]);
          if (allDone) activeStage = s + 1;
          else { activeStage = s; break; }
        }
        setCurrentStage(Math.min(activeStage, ALL_STAGES.length - 1));
      } catch (_) {}
    })();
  }, []));

  const toggleTask = async (stageIdx, taskIdx) => {
    const key = `${stageIdx}_${taskIdx}`;
    const next = { ...checked, [key]: !checked[key] };
    setChecked(next);
    await AsyncStorage.setItem('journeyChecked', JSON.stringify(next));

    // Recalculate progress and save to rehabProgress
    let totalDone = 0;
    const totalTasks = ALL_STAGES.length * 3;
    for (let s = 0; s < ALL_STAGES.length; s++) {
      for (let i = 0; i < 3; i++) {
        if (next[`${s}_${i}`]) totalDone++;
      }
    }
    const progress = Math.round((totalDone / totalTasks) * 100);
    await AsyncStorage.setItem('rehabProgress', String(progress));

    // Update current stage
    let activeStage = 0;
    for (let s = 0; s < ALL_STAGES.length; s++) {
      const allDone = ALL_STAGES[s].tasks.every((_, i) => next[`${s}_${i}`]);
      if (allDone) activeStage = s + 1;
      else { activeStage = s; break; }
    }
    setCurrentStage(Math.min(activeStage, ALL_STAGES.length - 1));
  };

  const getText = (obj, field) => {
    const key = `${field}${language === 'kz' ? 'Kz' : language === 'en' ? 'En' : 'Ru'}`;
    return obj[key] || obj[`${field}Ru`];
  };

  // Count total done for header
  let totalDone = 0, totalTasks = ALL_STAGES.length * 3;
  for (const k in checked) { if (checked[k]) totalDone++; }
  const overallProgress = Math.round((totalDone / totalTasks) * 100);

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.content}>

        {/* Header progress card */}
        <View style={styles.progressCard}>
          <View style={styles.progressRow}>
            <Ionicons name="trophy" size={22} color={C.orange} />
            <Text style={styles.progressTitle}>
              {language === 'ru' ? 'Общий прогресс' : language === 'kz' ? 'Жалпы прогресс' : 'Overall Progress'}
            </Text>
            <Text style={styles.progressPct}>{overallProgress}%</Text>
          </View>
          <View style={styles.barBg}>
            <View style={[styles.barFill, { width: `${overallProgress}%` }]} />
          </View>
          <Text style={styles.progressSub}>
            {language === 'ru' ? `Выполнено ${totalDone} из ${totalTasks} заданий`
              : language === 'kz' ? `${totalTasks} тапсырманың ${totalDone}-і орындалды`
              : `${totalDone} of ${totalTasks} tasks completed`}
          </Text>
        </View>

        {/* Stage list */}
        {ALL_STAGES.map((stage, sIdx) => {
          const doneTasks = stage.tasks.filter((_, i) => checked[`${sIdx}_${i}`]).length;
          const allDone   = doneTasks === 3;
          const isCurrent = sIdx === currentStage;
          const isLocked  = sIdx > currentStage;

          return (
            <View key={sIdx} style={[
              styles.stageCard,
              isCurrent && styles.stageCardCurrent,
              allDone   && styles.stageCardDone,
              isLocked  && styles.stageCardLocked,
            ]}>
              {/* Stage header */}
              <View style={styles.stageHeader}>
                <View style={[styles.stageNumBadge, allDone && styles.stageNumBadgeDone, isCurrent && styles.stageNumBadgeCurrent]}>
                  {allDone
                    ? <Ionicons name="checkmark" size={16} color={C.white} />
                    : <Text style={styles.stageNum}>{sIdx + 1}</Text>
                  }
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={[styles.stageTitle, isLocked && { color: C.secondaryText }]}>
                    {getText(stage, 'title')}
                  </Text>
                  <Text style={styles.stageDoneCount}>
                    {language === 'ru' ? `${doneTasks} из 3`
                      : language === 'kz' ? `3-тен ${doneTasks}`
                      : `${doneTasks} of 3`}
                  </Text>
                </View>
                {isCurrent && (
                  <View style={styles.currentPill}>
                    <Text style={styles.currentPillText}>
                      {language === 'ru' ? 'Сейчас' : language === 'kz' ? 'Қазір' : 'Now'}
                    </Text>
                  </View>
                )}
                {isLocked && <Ionicons name="lock-closed" size={16} color={C.secondaryText} />}
              </View>

              {/* Tasks — visible only for current and completed */}
              {!isLocked && (
                <View style={styles.taskList}>
                  {stage.tasks.map((task, tIdx) => {
                    const key  = `${sIdx}_${tIdx}`;
                    const done = !!checked[key];
                    return (
                      <TouchableOpacity
                        key={tIdx}
                        style={[styles.taskRow, done && styles.taskRowDone]}
                        onPress={() => toggleTask(sIdx, tIdx)}
                        activeOpacity={0.75}
                      >
                        <View style={[styles.checkbox, done && styles.checkboxDone]}>
                          {done && <Ionicons name="checkmark" size={13} color={C.white} />}
                        </View>
                        <Text style={[styles.taskText, done && styles.taskTextDone]}>
                          {task[language] || task.ru}
                        </Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>
              )}
            </View>
          );
        })}

        <View style={{ height: 32 }} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: C.background },
  content:   { maxWidth: 448, width: '100%', alignSelf: 'center', padding: 16 },

  // Progress card
  progressCard: {
    backgroundColor: C.primaryDark, borderRadius: 20, padding: 20, marginBottom: 18,
    shadowColor: C.primaryDark, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.2, shadowRadius: 10, elevation: 4,
  },
  progressRow:  { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 12 },
  progressTitle:{ flex: 1, fontSize: 16, fontWeight: '700', color: C.white },
  progressPct:  { fontSize: 22, fontWeight: '800', color: C.white },
  barBg:   { height: 10, backgroundColor: 'rgba(255,255,255,0.25)', borderRadius: 5, overflow: 'hidden', marginBottom: 8 },
  barFill: { height: '100%', backgroundColor: C.white, borderRadius: 5 },
  progressSub: { fontSize: 13, color: 'rgba(255,255,255,0.8)', fontWeight: '500' },

  // Stage card
  stageCard: {
    backgroundColor: C.white, borderRadius: 18, padding: 16, marginBottom: 10,
    borderWidth: 1, borderColor: C.border,
    shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.03, shadowRadius: 6, elevation: 1,
  },
  stageCardCurrent: { borderColor: C.primary, borderWidth: 1.5 },
  stageCardDone:    { borderColor: C.green, borderWidth: 1.5 },
  stageCardLocked:  { backgroundColor: '#F9FBFC', opacity: 0.7 },

  stageHeader:   { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 0 },
  stageNumBadge: {
    width: 32, height: 32, borderRadius: 10,
    backgroundColor: C.accentLight, justifyContent: 'center', alignItems: 'center',
  },
  stageNumBadgeCurrent: { backgroundColor: C.primary },
  stageNumBadgeDone:    { backgroundColor: C.green },
  stageNum:      { fontSize: 14, fontWeight: '800', color: C.primaryDark },
  stageTitle:    { fontSize: 14, fontWeight: '700', color: C.titleText, marginBottom: 2 },
  stageDoneCount:{ fontSize: 12, color: C.secondaryText, fontWeight: '500' },

  currentPill: {
    backgroundColor: C.accentLight, borderRadius: 10, paddingHorizontal: 10, paddingVertical: 4,
    borderWidth: 1, borderColor: C.primary,
  },
  currentPillText: { fontSize: 11, fontWeight: '700', color: C.primaryDark },

  // Task rows
  taskList:    { marginTop: 12, gap: 8 },
  taskRow: {
    flexDirection: 'row', alignItems: 'center', gap: 12,
    backgroundColor: C.background, borderRadius: 12,
    paddingVertical: 10, paddingHorizontal: 12,
    borderWidth: 1, borderColor: C.border,
  },
  taskRowDone: { backgroundColor: '#F0FFF4', borderColor: '#A5D6A7' },
  checkbox: {
    width: 24, height: 24, borderRadius: 7,
    borderWidth: 2, borderColor: C.primaryMid,
    justifyContent: 'center', alignItems: 'center',
    backgroundColor: C.white,
  },
  checkboxDone:   { backgroundColor: C.green, borderColor: C.green },
  taskText:       { flex: 1, fontSize: 13, color: C.bodyText, lineHeight: 18 },
  taskTextDone:   { color: C.secondaryText, textDecorationLine: 'line-through' },
});