import React, { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  const [language, setLanguageState] = useState('ru');

  useEffect(() => {
    AsyncStorage.getItem('appLanguage').then(saved => {
      if (saved && ['ru', 'kz', 'en'].includes(saved)) setLanguageState(saved);
    }).catch(() => {});
  }, []);

  const setLanguage = (lang) => {
    setLanguageState(lang);
    AsyncStorage.setItem('appLanguage', lang).catch(() => {});
  };

  const toggleLanguage = () => {
    const order = ['ru', 'kz', 'en'];
    const next = order[(order.indexOf(language) + 1) % order.length];
    setLanguage(next);
  };

  // Shows NEXT language label on the button
  const getLangLabel = () => {
    if (language === 'ru') return 'ҚАЗ';
    if (language === 'kz') return 'ENG';
    return 'РУС';
  };

  // Returns array of 2 other languages for the 2-button toggle
  const getOtherLangs = () => {
    const all = [
      { code: 'ru', label: 'РУС' },
      { code: 'kz', label: 'ҚАЗ' },
      { code: 'en', label: 'ENG' },
    ];
    return all.filter(l => l.code !== language);
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, toggleLanguage, getLangLabel, getOtherLangs }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const translations = {
  ru: {
    // Tab labels
    today: 'Сегодня',
    practices: 'Практики',
    journey: 'Прогресс',
    diary: 'Дневник',
    lectures: 'Лекции',
    tests: 'Тесты',
    // Today screen
    greeting: 'Здравствуйте!',
    currentStage: 'Текущий этап',
    adaptationStage: 'Адаптация',
    dailyRecommendations: 'Рекомендации на сегодня',
    recommendation1: 'Пейте достаточно воды (1.5–2 литра)',
    recommendation2: 'Выполните дыхательные упражнения',
    recommendation3: 'Следите за гигиеной послеоперационной раны',
    viewLectures: 'Посмотреть лекции',
    yourProgress: 'Ваш прогресс',
    recoveryDay: 'День восстановления',
    // Practices
    practicesForComfort: 'Практики для комфорта',
    practice1: 'Дыхательная гимнастика',
    practice2: 'Релаксация',
    practice3: 'Лёгкая разминка',
    practice4: 'Массаж',
    practice5: 'Медитация',
    steps: 'Шаги выполнения',
    startTimer: 'Начать',
    pauseTimer: 'Пауза',
    resetTimer: 'Сброс',
    completedToday: 'Выполнено сегодня',
    markComplete: 'Отметить как выполнено',
    // Feelings
    howDoYouFeel: 'Как вы себя чувствуете?',
    addNotes: 'Добавить заметки',
    notesPlaceholder: 'Опишите ваше самочувствие...',
    saveFeeling: 'Сохранить',
    feelingSaved: 'Запись сохранена!',
    // Journey
    recoveryJourney: 'Путь восстановления',
    journeyInfo: 'Каждый этап восстановления важен. Следуйте рекомендациям врача и не спешите. Ваше здоровье — это марафон, а не спринт.',
    currentStageLabel: 'Текущий этап',
    // Diary
    observationDiary: 'Дневник самонаблюдения',
    myRecords: 'Мои записи',
    statistics: 'Статистика за 7 дней',
    averageFeeling: 'Средняя оценка',
    totalRecords: 'Всего записей',
    noRecords: 'Пока нет записей',
    addFirstRecord: 'Добавьте первую запись о самочувствии',
    goToFeelings: 'Добавить запись',
    // Lessons
    lessonsTitle: 'Обучающие материалы',
    readMore: 'Читать далее',
    backToLessons: 'Назад к урокам',
    videoLectures: 'Видео-лекции',
    textLectures: 'Лекции',
    videoHint: 'Видео откроются в браузере или приложении YouTube',
    // Common
    back: 'Назад',
    close: 'Закрыть',
    today_label: 'Сегодня',
    yesterday_label: 'Вчера',
    attention: 'Внимание',
    selectFeeling: 'Пожалуйста, выберите оценку самочувствия',
    success: 'Успешно!',
    ok: 'OK',
    excellent: 'Отлично!',
    practiceMarked: 'Практика отмечена как выполненная',
    videoNotFound: 'Видео не найдено',
    linkError: 'Не удалось открыть ссылку',
    error: 'Ошибка',
    videoBanner: 'Видео-лекция',
  },

  kz: {
    // Tab labels
    today: 'Бүгін',
    practices: 'Практикалар',
    journey: 'Прогресс',
    diary: 'Күнделік',
    lectures: 'Лекциялар',
    tests: 'Тесттер',
    // Today screen
    greeting: 'Сәлеметсіз бе!',
    currentStage: 'Ағымдағы кезең',
    adaptationStage: 'Бейімделу',
    dailyRecommendations: 'Бүгінгі ұсыныстар',
    recommendation1: 'Жеткілікті су ішіңіз (1.5–2 литр)',
    recommendation2: 'Тыныс алу жаттығуларын орындаңыз',
    recommendation3: 'Операциядан кейінгі жараның гигиенасын қадағалаңыз',
    viewLectures: 'Лекцияларды қарау',
    yourProgress: 'Сіздің прогресіңіз',
    recoveryDay: 'Қалпына келу күні',
    // Practices
    practicesForComfort: 'Жайлылық үшін практикалар',
    practice1: 'Тыныс алу гимнастикасы',
    practice2: 'Релаксация',
    practice3: 'Жеңіл жаттығу',
    practice4: 'Массаж',
    practice5: 'Медитация',
    steps: 'Орындау қадамдары',
    startTimer: 'Бастау',
    pauseTimer: 'Кідірту',
    resetTimer: 'Қайта бастау',
    completedToday: 'Бүгін орындалды',
    markComplete: 'Орындалды деп белгілеу',
    // Feelings
    howDoYouFeel: 'Өзіңізді қалай сезінесіз?',
    addNotes: 'Жазбалар қосу',
    notesPlaceholder: 'Өзіңіздің жағдайыңызды сипаттаңыз...',
    saveFeeling: 'Сақтау',
    feelingSaved: 'Жазба сақталды!',
    // Journey
    recoveryJourney: 'Қалпына келу жолы',
    journeyInfo: 'Қалпына келудің әрбір кезеңі маңызды. Дәрігердің ұсыныстарын орындаңыз. Сіздің денсаулығыңыз — бұл марафон, спринт емес.',
    currentStageLabel: 'Ағымдағы кезең',
    // Diary
    observationDiary: 'Өзін-өзі бақылау күнделігі',
    myRecords: 'Менің жазбаларым',
    statistics: '7 күндік статистика',
    averageFeeling: 'Орташа баға',
    totalRecords: 'Барлығы жазбалар',
    noRecords: 'Әзірге жазбалар жоқ',
    addFirstRecord: 'Денсаулық туралы алғашқы жазба қосыңыз',
    goToFeelings: 'Жазба қосу',
    // Lessons
    lessonsTitle: 'Оқу материалдары',
    readMore: 'Әрі қарай оқу',
    backToLessons: 'Сабақтарға оралу',
    videoLectures: 'Бейне-лекциялар',
    textLectures: 'Лекциялар',
    videoHint: 'Бейнелер браузерде немесе YouTube қосымшасында ашылады',
    // Common
    back: 'Артқа',
    close: 'Жабу',
    today_label: 'Бүгін',
    yesterday_label: 'Кеше',
    attention: 'Назар аударыңыз',
    selectFeeling: 'Өзіңіздің жағдайыңызды бағалаңыз',
    success: 'Сәтті!',
    ok: 'OK',
    excellent: 'Керемет!',
    practiceMarked: 'Практика орындалды деп белгіленді',
    videoNotFound: 'Бейне табылмады',
    linkError: 'Сілтемені ашу мүмкін болмады',
    error: 'Қате',
    videoBanner: 'Бейне-лекция',
  },

  en: {
    // Tab labels
    today: 'Today',
    practices: 'Practices',
    journey: 'Progress',
    diary: 'Diary',
    lectures: 'Lectures',
    tests: 'Tests',
    // Today screen
    greeting: 'Hello!',
    currentStage: 'Current stage',
    adaptationStage: 'Adaptation',
    dailyRecommendations: "Today's recommendations",
    recommendation1: 'Drink enough water (1.5–2 liters)',
    recommendation2: 'Complete breathing exercises',
    recommendation3: 'Monitor post-operative wound hygiene',
    viewLectures: 'View lectures',
    yourProgress: 'Your progress',
    recoveryDay: 'Recovery day',
    // Practices
    practicesForComfort: 'Comfort practices',
    practice1: 'Breathing exercises',
    practice2: 'Relaxation',
    practice3: 'Light warm-up',
    practice4: 'Massage',
    practice5: 'Meditation',
    steps: 'Steps',
    startTimer: 'Start',
    pauseTimer: 'Pause',
    resetTimer: 'Reset',
    completedToday: 'Completed today',
    markComplete: 'Mark as complete',
    // Feelings
    howDoYouFeel: 'How are you feeling?',
    addNotes: 'Add notes',
    notesPlaceholder: 'Describe how you feel...',
    saveFeeling: 'Save',
    feelingSaved: 'Record saved!',
    // Journey
    recoveryJourney: 'Recovery journey',
    journeyInfo: "Every stage of recovery matters. Follow your doctor's advice. Your health is a marathon, not a sprint.",
    currentStageLabel: 'Current stage',
    // Diary
    observationDiary: 'Observation diary',
    myRecords: 'My records',
    statistics: '7-day statistics',
    averageFeeling: 'Average rating',
    totalRecords: 'Total records',
    noRecords: 'No records yet',
    addFirstRecord: 'Add your first well-being record',
    goToFeelings: 'Add record',
    // Lessons
    lessonsTitle: 'Learning materials',
    readMore: 'Read more',
    backToLessons: 'Back to lessons',
    videoLectures: 'Video lectures',
    textLectures: 'Lectures',
    videoHint: 'Videos will open in your browser or the YouTube app',
    // Common
    back: 'Back',
    close: 'Close',
    today_label: 'Today',
    yesterday_label: 'Yesterday',
    attention: 'Attention',
    selectFeeling: 'Please select your feeling rating',
    success: 'Success!',
    ok: 'OK',
    excellent: 'Excellent!',
    practiceMarked: 'Practice marked as completed',
    videoNotFound: 'Video not found',
    linkError: 'Could not open link',
    error: 'Error',
    videoBanner: 'Video lecture',
  },
};