// SF-36 Quality of Life Test Data

export const SF36_QUESTIONS = [
  // Q1 - General health
  {
    id: 1, type: 'health5',
    textRu: 'В целом Вы бы оценили состояние Вашего здоровья как:',
    textKz: 'Жалпы, сіз өзіңіздің денсаулығыңыздың жай-күйін қалай бағалайсыз:',
    textEn: 'In general, would you say your health is:',
  },
  // Q2 - Health change
  {
    id: 2, type: 'change5',
    textRu: 'Как бы Вы в целом оценили своё здоровье сейчас по сравнению с тем, что было год назад:',
    textKz: 'Жалпы, денсаулығыңызды бір жыл бұрынғымен салыстырғанда қазір қалай бағалайсыз:',
    textEn: 'Compared to one year ago, how would you rate your health in general now:',
  },
  // Q3-12 Physical functioning
  {
    id: 3, type: 'phys3',
    textRu: 'Ограничивает ли Вас состояние здоровья в тяжёлых физических нагрузках (бег, поднятие тяжестей, силовые виды спорта)?',
    textKz: 'Денсаулығыңыз сізді ауыр физикалық жүктемелерде (жүгіру, ауыр жүк көтеру, күш спорты) шектей ме?',
    textEn: 'Does your health limit you in vigorous activities (running, lifting heavy objects, strenuous sports)?',
  },
  {
    id: 4, type: 'phys3',
    textRu: 'Ограничивает ли Вас здоровье в умеренных нагрузках (передвинуть стол, поработать с пылесосом, собирать грибы)?',
    textKz: 'Денсаулығыңыз сізді орташа жүктемелерде (үстел жылжыту, шаңсорғышпен жұмыс, саңырауқұлақ теру) шектей ме?',
    textEn: 'Does your health limit you in moderate activities (moving a table, vacuuming, picking mushrooms)?',
  },
  {
    id: 5, type: 'phys3',
    textRu: 'Ограничивает ли Вас здоровье при подъёме или переносе сумки с продуктами?',
    textKz: 'Денсаулығыңыз сізді азық-түлік сөмкесін көтергенде немесе тасығанда шектей ме?',
    textEn: 'Does your health limit you in lifting or carrying groceries?',
  },
  {
    id: 6, type: 'phys3',
    textRu: 'Ограничивает ли Вас здоровье при подъёме пешком по лестнице на несколько пролётов?',
    textKz: 'Денсаулығыңыз сізді баспалдақпен бірнеше қабатқа көтерілгенде шектей ме?',
    textEn: 'Does your health limit you in climbing several flights of stairs?',
  },
  {
    id: 7, type: 'phys3',
    textRu: 'Ограничивает ли Вас здоровье при подъёме пешком по лестнице на один пролёт?',
    textKz: 'Денсаулығыңыз сізді баспалдақпен бір қабатқа көтерілгенде шектей ме?',
    textEn: 'Does your health limit you in climbing one flight of stairs?',
  },
  {
    id: 8, type: 'phys3',
    textRu: 'Ограничивает ли Вас здоровье при наклонах, становлении на колени, приседании?',
    textKz: 'Денсаулығыңыз сізді еңкейгенде, тізерлегенде, шөккенде шектей ме?',
    textEn: 'Does your health limit you in bending, kneeling, or stooping?',
  },
  {
    id: 9, type: 'phys3',
    textRu: 'Ограничивает ли Вас здоровье при ходьбе более одного километра?',
    textKz: 'Денсаулығыңыз сізді бір километрден астам жүргенде шектей ме?',
    textEn: 'Does your health limit you in walking more than one kilometer?',
  },
  {
    id: 10, type: 'phys3',
    textRu: 'Ограничивает ли Вас здоровье при ходьбе на расстояние нескольких кварталов?',
    textKz: 'Денсаулығыңыз сізді бірнеше кварталды жүргенде шектей ме?',
    textEn: 'Does your health limit you in walking several blocks?',
  },
  {
    id: 11, type: 'phys3',
    textRu: 'Ограничивает ли Вас здоровье при ходьбе на расстояние одного квартала?',
    textKz: 'Денсаулығыңыз сізді бір квартал жүргенде шектей ме?',
    textEn: 'Does your health limit you in walking one block?',
  },
  {
    id: 12, type: 'phys3',
    textRu: 'Ограничивает ли Вас здоровье при самостоятельном купании или одевании?',
    textKz: 'Денсаулығыңыз сізді өз бетіңізше шомылу немесе кию кезінде шектей ме?',
    textEn: 'Does your health limit you in bathing or dressing yourself?',
  },
  // Q13-16 Role physical
  {
    id: 13, type: 'yesno',
    textRu: 'За последние 4 недели физическое состояние вынудило Вас сократить количество времени на работу или другие дела?',
    textKz: 'Соңғы 4 апта ішінде дене жай-күйіңіз сізді жұмысқа немесе басқа іс-шараларға жұмсайтын уақытты қысқартуға мәжбүр етті ме?',
    textEn: 'During the past 4 weeks, did your physical health cause you to cut down on the amount of time you spent on work or activities?',
  },
  {
    id: 14, type: 'yesno',
    textRu: 'За последние 4 недели из-за физического состояния Вы сделали меньше, чем хотели?',
    textKz: 'Соңғы 4 апта ішінде дене жай-күйіңізге байланысты сіз қалағаныңыздан аз жасадыңыз ба?',
    textEn: 'During the past 4 weeks, did your physical health cause you to accomplish less than you would like?',
  },
  {
    id: 15, type: 'yesno',
    textRu: 'За последние 4 недели физическое состояние ограничивало Вас в выполнении определённых видов работ?',
    textKz: 'Соңғы 4 апта ішінде дене жай-күйіңіз сізді белгілі бір жұмыс түрлерін орындауда шектеді ме?',
    textEn: 'During the past 4 weeks, were you limited in the kind of work or activities due to physical health?',
  },
  {
    id: 16, type: 'yesno',
    textRu: 'За последние 4 недели были ли трудности при выполнении работы (требовались дополнительные усилия)?',
    textKz: 'Соңғы 4 апта ішінде жұмысты орындауда қиындықтар болды ма (қосымша күш қажет болды ма)?',
    textEn: 'During the past 4 weeks, did you have difficulty performing work or activities (required extra effort)?',
  },
  // Q17-19 Role emotional
  {
    id: 17, type: 'yesno',
    textRu: 'За последние 4 недели из-за эмоционального состояния Вы сократили время на работу или другие дела?',
    textKz: 'Соңғы 4 апта ішінде эмоционалдық жай-күйіңізге байланысты жұмысқа немесе іс-шараларға уақытты қысқарттыңыз ба?',
    textEn: 'During the past 4 weeks, did your emotional state cause you to cut down on time for work or activities?',
  },
  {
    id: 18, type: 'yesno',
    textRu: 'За последние 4 недели из-за эмоционального состояния Вы сделали меньше, чем хотели?',
    textKz: 'Соңғы 4 апта ішінде эмоционалдық жай-күйіңізге байланысты қалағаныңыздан аз жасадыңыз ба?',
    textEn: 'During the past 4 weeks, did your emotional state cause you to accomplish less than you would like?',
  },
  {
    id: 19, type: 'yesno',
    textRu: 'За последние 4 недели из-за эмоционального состояния Вы выполняли работу менее аккуратно, чем обычно?',
    textKz: 'Соңғы 4 апта ішінде эмоционалдық жай-күйіңізге байланысты жұмысты әдеттегіден аз мұқияттылықпен орындадыңыз ба?',
    textEn: 'During the past 4 weeks, did your emotional state cause you to do work less carefully than usual?',
  },
  // Q20 Social functioning
  {
    id: 20, type: 'social5',
    textRu: 'Насколько Ваше физическое и эмоциональное состояние мешало общению с семьёй, друзьями или коллегами за последние 4 недели?',
    textKz: 'Соңғы 4 апта ішінде дене және эмоционалдық жай-күйіңіз отбасымен, достарыңызбен немесе әріптестеріңізбен қарым-қатынасыңызға қаншалықты кедергі болды?',
    textEn: 'During the past 4 weeks, how much did your physical or emotional health interfere with social activities with family, friends, or coworkers?',
  },
  // Q21 Bodily pain
  {
    id: 21, type: 'pain6',
    textRu: 'Насколько сильную физическую боль Вы испытывали за последние 4 недели?',
    textKz: 'Соңғы 4 апта ішінде сіз қандай қарқынды дене ауырсынуын сезіндіңіз?',
    textEn: 'How much bodily pain have you had during the past 4 weeks?',
  },
  // Q22 Pain interference
  {
    id: 22, type: 'painwork5',
    textRu: 'В какой степени боль в течение последних 4 недель мешала Вашей нормальной работе (включая домашнюю)?',
    textKz: 'Соңғы 4 апта ішінде ауырсыну сіздің қалыпты жұмысыңызға (үй жұмысын қосқанда) қаншалықты кедергі болды?',
    textEn: 'During the past 4 weeks, how much did pain interfere with your normal work (including housework)?',
  },
  // Q23-31 Mental health / vitality
  {
    id: 23, type: 'mental6',
    textRu: 'Вы чувствовали себя бодрым(ой)?',
    textKz: 'Сіз өзіңізді сергек сезіндіңіз бе?',
    textEn: 'Did you feel full of pep/energy?',
  },
  {
    id: 24, type: 'mental6',
    textRu: 'Вы сильно нервничали?',
    textKz: 'Сіз қатты алаңдадыңыз ба?',
    textEn: 'Have you been a very nervous person?',
  },
  {
    id: 25, type: 'mental6',
    textRu: 'Вы чувствовали себя таким(ой) подавленным(ой), что ничто не могло Вас взбодрить?',
    textKz: 'Сіз ештеңе сізді қуантып жібере алмайтындай өте күйзелген сезіндіңіз бе?',
    textEn: 'Have you felt so down that nothing could cheer you up?',
  },
  {
    id: 26, type: 'mental6',
    textRu: 'Вы чувствовали себя спокойным(ой) и умиротворённым(ой)?',
    textKz: 'Сіз өзіңізді тыныш және бейбіт сезіндіңіз бе?',
    textEn: 'Have you felt calm and peaceful?',
  },
  {
    id: 27, type: 'mental6',
    textRu: 'Вы чувствовали себя полным(ой) сил и энергии?',
    textKz: 'Сіз өзіңізді күш пен энергияға толы сезіндіңіз бе?',
    textEn: 'Did you have a lot of energy?',
  },
  {
    id: 28, type: 'mental6',
    textRu: 'Вы чувствовали себя упавшим(ой) духом и печальным(ой)?',
    textKz: 'Сіз өзіңізді күйзелген және мұңды сезіндіңіз бе?',
    textEn: 'Have you felt downhearted and blue?',
  },
  {
    id: 29, type: 'mental6',
    textRu: 'Вы чувствовали себя измученным(ой)?',
    textKz: 'Сіз өзіңізді азапталған сезіндіңіз бе?',
    textEn: 'Did you feel worn out?',
  },
  {
    id: 30, type: 'mental6',
    textRu: 'Вы чувствовали себя счастливым(ой)?',
    textKz: 'Сіз өзіңізді бақытты сезіндіңіз бе?',
    textEn: 'Have you been a happy person?',
  },
  {
    id: 31, type: 'mental6',
    textRu: 'Вы чувствовали себя уставшим(ей)?',
    textKz: 'Сіз өзіңізді шаршаған сезіндіңіз бе?',
    textEn: 'Did you feel tired?',
  },
  // Q32 Social function frequency
  {
    id: 32, type: 'socialfreq5',
    textRu: 'Как часто за последние 4 недели физическое или эмоциональное состояние мешало Вам активно общаться с людьми?',
    textKz: 'Соңғы 4 апта ішінде дене немесе эмоционалдық жай-күйіңіз сізге адамдармен белсенді қарым-қатынасыңызға жиі кедергі болды ма?',
    textEn: 'How often during the past 4 weeks did your physical or emotional state interfere with your social activities?',
  },
  // Q33-36 General health perceptions
  {
    id: 33, type: 'ghperception',
    textRu: 'Мне кажется, что я более склонен(а) к болезням, чем другие',
    textKz: 'Маған басқаларға қарағанда ауруға бейімделген сияқтымын',
    textEn: 'I seem to get sick a bit easier than other people',
  },
  {
    id: 34, type: 'ghperception',
    textRu: 'Моё здоровье не хуже, чем у большинства моих знакомых',
    textKz: 'Менің денсаулығым таныстарымның көпшілігінен жаман емес',
    textEn: 'I am as healthy as anybody I know',
  },
  {
    id: 35, type: 'ghperception',
    textRu: 'Я ожидаю, что моё здоровье ухудшится',
    textKz: 'Менің денсаулығым нашарлайды деп күтемін',
    textEn: 'I expect my health to get worse',
  },
  {
    id: 36, type: 'ghperception',
    textRu: 'У меня отличное здоровье',
    textKz: 'Менің денсаулығым керемет',
    textEn: 'My health is excellent',
  },
];

// Answer options per type
export const SF36_OPTIONS = {
  health5: {
    ru: ['Отличное', 'Очень хорошее', 'Хорошее', 'Посредственное', 'Плохое'],
    kz: ['Керемет', 'Өте жақсы', 'Жақсы', 'Орташа', 'Нашар'],
    en: ['Excellent', 'Very good', 'Good', 'Fair', 'Poor'],
    scores: [5, 4, 3, 2, 1],
    positive: true,
  },
  change5: {
    ru: ['Значительно лучше, чем год назад', 'Несколько лучше, чем год назад', 'Примерно так же, как год назад', 'Несколько хуже, чем год назад', 'Гораздо хуже, чем год назад'],
    kz: ['Бір жыл бұрынғыдан айтарлықтай жақсы', 'Бір жыл бұрынғыдан біршама жақсы', 'Бір жыл бұрынғыдай', 'Бір жыл бұрынғыдан біршама нашар', 'Бір жыл бұрынғыдан әлдеқайда нашар'],
    en: ['Much better than a year ago', 'Somewhat better than a year ago', 'About the same as a year ago', 'Somewhat worse than a year ago', 'Much worse than a year ago'],
    scores: [5, 4, 3, 2, 1],
    positive: true,
  },
  phys3: {
    ru: ['Да, значительно ограничивает', 'Да, немного ограничивает', 'Нет, совсем не ограничивает'],
    kz: ['Иә, айтарлықтай шектейді', 'Иә, азғана шектейді', 'Жоқ, мүлдем шектемейді'],
    en: ['Yes, significantly limited', 'Yes, slightly limited', 'No, not limited at all'],
    scores: [1, 2, 3],
    positive: true,
  },
  yesno: {
    ru: ['Да', 'Нет'],
    kz: ['Иә', 'Жоқ'],
    en: ['Yes', 'No'],
    scores: [1, 2],
    positive: true,
  },
  social5: {
    ru: ['Совсем не мешало', 'Немного', 'Умеренно', 'Сильно', 'Очень сильно'],
    kz: ['Мүлдем кедергі болмады', 'Аздап', 'Орташа', 'Күшті', 'Өте күшті'],
    en: ['Not at all', 'Slightly', 'Moderately', 'Quite a bit', 'Extremely'],
    scores: [5, 4, 3, 2, 1],
    positive: true,
  },
  pain6: {
    ru: ['Совсем не испытывал(а)', 'Очень слабую', 'Слабую', 'Умеренную', 'Сильную', 'Очень сильную'],
    kz: ['Мүлдем сезінбедім', 'Өте әлсіз', 'Әлсіз', 'Орташа', 'Күшті', 'Өте күшті'],
    en: ['None at all', 'Very mild', 'Mild', 'Moderate', 'Severe', 'Very severe'],
    scores: [6, 5, 4, 3, 2, 1],
    positive: true,
  },
  painwork5: {
    ru: ['Совсем не мешала', 'Немного', 'Умеренно', 'Сильно', 'Очень сильно'],
    kz: ['Мүлдем кедергі болмады', 'Аздап', 'Орташа', 'Күшті', 'Өте күшті'],
    en: ['Not at all', 'Slightly', 'Moderately', 'Quite a bit', 'Extremely'],
    scores: [5, 4, 3, 2, 1],
    positive: true,
  },
  mental6: {
    ru: ['Всё время', 'Большую часть времени', 'Часто', 'Иногда', 'Редко', 'Ни разу'],
    kz: ['Үнемі', 'Уақыттың көп бөлігінде', 'Жиі', 'Кейде', 'Сирек', 'Ешқашан'],
    en: ['All of the time', 'Most of the time', 'A good bit of the time', 'Some of the time', 'A little of the time', 'None of the time'],
    scores: [6, 5, 4, 3, 2, 1], // will be reversed for negative questions
    positive: true,
  },
  socialfreq5: {
    ru: ['Всё время', 'Большую часть времени', 'Иногда', 'Редко', 'Ни разу'],
    kz: ['Үнемі', 'Уақыттың көп бөлігінде', 'Кейде', 'Сирек', 'Ешқашан'],
    en: ['All of the time', 'Most of the time', 'Sometimes', 'Rarely', 'None of the time'],
    scores: [1, 2, 3, 4, 5],
    positive: true,
  },
  ghperception: {
    ru: ['Определённо верно', 'В основном верно', 'Не знаю', 'В основном неверно', 'Определённо неверно'],
    kz: ['Анық дұрыс', 'Негізінен дұрыс', 'Білмеймін', 'Негізінен дұрыс емес', 'Анық дұрыс емес'],
    en: ['Definitely true', 'Mostly true', 'Not sure', 'Mostly false', 'Definitely false'],
    scores: [1, 2, 3, 4, 5], // reversed for negative items (33, 35)
    positive: true,
  },
};

// Questions where LOWER answer index = WORSE (negative items - scores reversed)
const NEGATIVE_IDS = [24, 25, 28, 29, 31, 33, 35];

export function getSF36Score(answers) {
  // answers = { questionId: answerIndex }
  let total = 0;
  let maxTotal = 0;
  let answered = 0;

  SF36_QUESTIONS.forEach(q => {
    if (answers[q.id] === undefined) return;
    const opts = SF36_OPTIONS[q.type];
    const idx = answers[q.id];
    let score = opts.scores[idx];

    // Reverse scoring for negative questions
    if (NEGATIVE_IDS.includes(q.id)) {
      const maxScore = Math.max(...opts.scores);
      const minScore = Math.min(...opts.scores);
      score = maxScore + minScore - score;
    }

    total += score;
    maxTotal += Math.max(...opts.scores);
    answered++;
  });

  if (answered === 0) return { percent: 0, answered: 0 };
  const percent = Math.round((total / maxTotal) * 100);
  return { percent, answered, total, maxTotal };
}

export function getSF36Result(percent, language) {
  if (percent >= 75) return {
    level: 'high',
    label: { ru: 'Высокое качество жизни', kz: 'Өмір сапасы жоғары', en: 'High quality of life' }[language] || 'High quality of life',
    desc: {
      ru: 'Ваши показатели здоровья и качества жизни в норме или выше нормы. Продолжайте придерживаться рекомендаций врача.',
      kz: 'Сіздің денсаулық көрсеткіштеріңіз бен өмір сапаңыз қалыпты немесе одан жоғары. Дәрігердің ұсыныстарын орындауды жалғастырыңыз.',
      en: 'Your health indicators and quality of life are normal or above. Keep following your doctor\'s recommendations.',
    }[language] || '',
    color: '#4CAF50',
  };
  if (percent >= 50) return {
    level: 'medium',
    label: { ru: 'Умеренное качество жизни', kz: 'Өмір сапасы орташа', en: 'Moderate quality of life' }[language] || 'Moderate quality of life',
    desc: {
      ru: 'Некоторые аспекты здоровья требуют внимания. Обсудите результаты с Вашим врачом.',
      kz: 'Денсаулықтың кейбір аспектілері назар аударуды қажет етеді. Нәтижелерді дәрігерімен талқылаңыз.',
      en: 'Some aspects of your health require attention. Discuss the results with your doctor.',
    }[language] || '',
    color: '#FFB74D',
  };
  return {
    level: 'low',
    label: { ru: 'Сниженное качество жизни', kz: 'Өмір сапасы төмен', en: 'Reduced quality of life' }[language] || 'Reduced quality of life',
    desc: {
      ru: 'Результаты указывают на значительное снижение качества жизни. Пожалуйста, обратитесь к врачу для корректировки плана лечения.',
      kz: 'Нәтижелер өмір сапасының айтарлықтай төмендегенін көрсетеді. Ем жоспарын түзету үшін дәрігерге хабарласыңыз.',
      en: 'Results indicate a significant reduction in quality of life. Please consult your doctor to adjust your treatment plan.',
    }[language] || '',
    color: '#E57373',
  };
}