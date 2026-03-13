// КОП-25 — Количественная оценка приверженности к лечению

export const KOP25_QUESTIONS = [
  {
    id: 1,
    textRu: 'Врач назначил вам лекарство, которое нужно принимать несколько раз в день в течение многих лет. Насколько сложно для вас выполнять эту рекомендацию?',
    textKz: 'Дәрігер сізге жылдар бойы күніне бірнеше рет қабылдайтын дәрі тағайындады. Бұл ұсынысты орындау сіз үшін қаншалықты қиын?',
    textEn: 'Your doctor prescribed a medication that you need to take several times a day for many years. How difficult is it for you to follow this recommendation?',
    type: 'difficulty',
  },
  {
    id: 2,
    textRu: 'Врач назначил вам лекарство, которое нужно принимать каждый день в течение многих лет. Насколько сложно для вас выполнять эту рекомендацию?',
    textKz: 'Дәрігер сізге жылдар бойы күн сайын қабылдайтын дәрі тағайындады. Бұл ұсынысты орындау сіз үшін қаншалықты қиын?',
    textEn: 'Your doctor prescribed a medication that you need to take every day for many years. How difficult is it for you to follow this recommendation?',
    type: 'difficulty',
  },
  {
    id: 3,
    textRu: 'Врач выявил у вас хроническую болезнь. Важно ли вам знать, какими признаками она проявляется?',
    textKz: 'Дәрігер сізде созылмалы ауру анықтады. Ауру белгілері туралы білу сіз үшін маңызды ма?',
    textEn: 'Your doctor diagnosed you with a chronic illness. How important is it for you to know what symptoms it manifests with?',
    type: 'importance',
  },
  {
    id: 4,
    textRu: 'Хроническая болезнь вынуждает изменить привычную диету. Насколько сложно для вас такое изменение?',
    textKz: 'Созылмалы ауру қалыпты диетаны өзгертуге мәжбүрлейді. Мұндай өзгеріс сіз үшін қаншалықты қиын?',
    textEn: 'A chronic illness forces you to change your usual diet. How difficult is this change for you?',
    type: 'difficulty',
  },
  {
    id: 5,
    textRu: 'Хроническая болезнь вынуждает изменить привычный образ жизни. Насколько сложно для вас такое изменение?',
    textKz: 'Созылмалы ауру қалыпты өмір салтын өзгертуге мәжбүрлейді. Мұндай өзгеріс сіз үшін қаншалықты қиын?',
    textEn: 'A chronic illness forces you to change your usual lifestyle. How difficult is this change for you?',
    type: 'difficulty',
  },
  {
    id: 6,
    textRu: 'Если у вас есть сексуальная жизнь, насколько важно для вас сохранять её на привычном уровне?',
    textKz: 'Егер сізде жыныстық өмір болса, оны қалыпты деңгейде сақтау сіз үшін қаншалықты маңызды?',
    textEn: 'If you have a sexual life, how important is it for you to maintain it at your usual level?',
    type: 'importance',
  },
  {
    id: 7,
    textRu: 'Хроническая болезнь имеет свои проявления. Насколько важно для вас не ощущать эти проявления?',
    textKz: 'Созылмалы ауруда өзіндік белгілері болады. Осы белгілерді сезінбеу сіз үшін қаншалықты маңызды?',
    textEn: 'A chronic illness has its own symptoms. How important is it for you not to feel these symptoms?',
    type: 'importance',
  },
  {
    id: 8,
    textRu: 'Врач предложил вам каждый день в течение многих лет отмечать имеющиеся проявления болезни. Насколько сложно для вас выполнять эту рекомендацию?',
    textKz: 'Дәрігер жылдар бойы күн сайын аурудың белгілерін тіркеуді ұсынды. Бұл ұсынысты орындау сіз үшін қаншалықты қиын?',
    textEn: 'Your doctor suggested you track your disease symptoms every day for many years. How difficult is it for you to follow this recommendation?',
    type: 'difficulty',
  },
  {
    id: 9,
    textRu: 'Врач назначил вам несколько лекарств, которые нужно принимать каждый день в течение многих лет. Насколько сложно для вас выполнять эту рекомендацию?',
    textKz: 'Дәрігер сізге жылдар бойы күн сайын қабылдайтын бірнеше дәрі тағайындады. Бұл ұсынысты орындау сіз үшін қаншалықты қиын?',
    textEn: 'Your doctor prescribed several medications that you need to take every day for many years. How difficult is it for you to follow this recommendation?',
    type: 'difficulty',
  },
  {
    id: 10,
    textRu: 'Врач назначил лекарство, которое нужно принимать каждый день в течение многих лет. Будете ли вы точно выполнять эту рекомендацию?',
    textKz: 'Дәрігер жылдар бойы күн сайын қабылдайтын дәрі тағайындады. Бұл ұсынысты дәл орындайсыз ба?',
    textEn: 'Your doctor prescribed a medication to take every day for many years. Will you strictly follow this recommendation?',
    type: 'intention',
  },
  {
    id: 11,
    textRu: 'Хроническая болезнь может ограничить привычную жизнь, активный отдых и развлечения. Насколько сложно для вас пойти на такие ограничения?',
    textKz: 'Созылмалы ауру қалыпты өмірді, белсенді демалыс пен ойын-сауықты шектеуі мүмкін. Мұндай шектеулерге бару сіз үшін қаншалықты қиын?',
    textEn: 'A chronic illness may limit your usual life, active recreation and entertainment. How difficult is it for you to accept such limitations?',
    type: 'difficulty',
  },
  {
    id: 12,
    textRu: 'Приём лекарств может вызывать неприятные ощущения. Насколько сложно для вас будет переносить такие ощущения?',
    textKz: 'Дәрі қабылдау жағымсыз сезімдерді тудыруы мүмкін. Мұндай сезімдерді көтеру сіз үшін қаншалықты қиын болады?',
    textEn: 'Taking medications may cause unpleasant sensations. How difficult will it be for you to tolerate such sensations?',
    type: 'difficulty',
  },
  {
    id: 13,
    textRu: 'Хроническая болезнь приводит к необходимости регулярно посещать врача. Насколько сложно для вас такое врачебное наблюдение?',
    textKz: 'Созылмалы ауру дәрігерге үнемі барудың қажеттілігіне алып келеді. Мұндай дәрігерлік бақылау сіз үшін қаншалықты қиын?',
    textEn: 'A chronic illness requires regular doctor visits. How difficult is this medical follow-up for you?',
    type: 'difficulty',
  },
  {
    id: 14,
    textRu: 'Все люди верят или не верят в Бога. Насколько важно для вас верить в Бога?',
    textKz: 'Барлық адамдар Аллаға сенеді немесе сенбейді. Аллаға сену сіз үшін қаншалықты маңызды?',
    textEn: 'All people either believe or do not believe in God. How important is it for you to believe in God?',
    type: 'importance',
  },
  {
    id: 15,
    textRu: 'Хроническая болезнь может изменить работу внутренних органов и анализы. Насколько важно для вас знать результаты анализов?',
    textKz: 'Созылмалы ауру іш мүшелерінің жұмысы мен талдауларды өзгертуі мүмкін. Талдау нәтижелерін білу сіз үшін қаншалықты маңызды?',
    textEn: 'A chronic illness can change the functioning of internal organs and test results. How important is it for you to know your test results?',
    type: 'importance',
  },
  {
    id: 16,
    textRu: 'Хроническая болезнь может привести к инвалидности. Насколько важно для вас получить или подтвердить группу инвалидности?',
    textKz: 'Созылмалы ауру мүгедектікке алып келуі мүмкін. Мүгедектік тобын алу немесе растау сіз үшін қаншалықты маңызды?',
    textEn: 'A chronic illness may lead to disability. How important is it for you to obtain or confirm a disability status?',
    type: 'importance',
  },
  {
    id: 17,
    textRu: 'Врач сообщил, что в связи с болезнью нужно изменить привычную диету. Будете ли вы точно выполнять эту рекомендацию?',
    textKz: 'Дәрігер ауруға байланысты қалыпты диетаны өзгерту қажет екенін хабарлады. Бұл ұсынысты дәл орындайсыз ба?',
    textEn: 'Your doctor said you need to change your usual diet due to your illness. Will you strictly follow this recommendation?',
    type: 'intention',
  },
  {
    id: 18,
    textRu: 'Врач сообщил, что в связи с болезнью нужно изменить привычный образ жизни. Будете ли вы точно выполнять эту рекомендацию?',
    textKz: 'Дәрігер ауруға байланысты қалыпты өмір салтын өзгерту қажет екенін хабарлады. Бұл ұсынысты дәл орындайсыз ба?',
    textEn: 'Your doctor said you need to change your usual lifestyle due to your illness. Will you strictly follow this recommendation?',
    type: 'intention',
  },
  {
    id: 19,
    textRu: 'Врач сообщил, что назначенные лекарства могут ухудшать сексуальную жизнь. Будете ли вы после этого принимать такие лекарства?',
    textKz: 'Дәрігер тағайындалған дәрілер жыныстық өмірді нашарлатуы мүмкін екенін хабарлады. Осыдан кейін мұндай дәрілерді қабылдайсыз ба?',
    textEn: 'Your doctor informed you that the prescribed medications may worsen your sexual life. Will you still take these medications?',
    type: 'intention',
  },
  {
    id: 20,
    textRu: 'Врач сообщил, что назначенные лекарства могут вызывать неприятные ощущения, в том числе и те, что вы у себя уже наблюдаете. Будете ли вы принимать такие лекарства?',
    textKz: 'Дәрігер тағайындалған дәрілер жағымсыз сезімдер тудыруы мүмкін екенін хабарлады. Мұндай дәрілерді қабылдайсыз ба?',
    textEn: 'Your doctor informed you that the prescribed medications may cause unpleasant sensations, including ones you already experience. Will you take these medications?',
    type: 'intention',
  },
  {
    id: 21,
    textRu: 'Врач предложил каждый день в течение многих лет отмечать имеющиеся проявления болезни. Будете ли вы точно выполнять эту рекомендацию?',
    textKz: 'Дәрігер жылдар бойы күн сайын аурудың белгілерін тіркеуді ұсынды. Бұл ұсынысты дәл орындайсыз ба?',
    textEn: 'Your doctor suggested tracking your disease symptoms every day for many years. Will you strictly follow this recommendation?',
    type: 'intention',
  },
  {
    id: 22,
    textRu: 'Врач назначил несколько лекарств, которые нужно принимать каждый день в течение многих лет. Будете ли вы точно выполнять эту рекомендацию?',
    textKz: 'Дәрігер жылдар бойы күн сайын қабылдайтын бірнеше дәрі тағайындады. Бұл ұсынысты дәл орындайсыз ба?',
    textEn: 'Your doctor prescribed several medications to take every day for many years. Will you strictly follow this recommendation?',
    type: 'intention',
  },
  {
    id: 23,
    textRu: 'Врач назначил лекарство, которое нужно принимать несколько раз в день в течение многих лет. Будете ли вы точно выполнять эту рекомендацию?',
    textKz: 'Дәрігер жылдар бойы күніне бірнеше рет қабылдайтын дәрі тағайындады. Бұл ұсынысты дәл орындайсыз ба?',
    textEn: 'Your doctor prescribed a medication to take several times a day for many years. Will you strictly follow this recommendation?',
    type: 'intention',
  },
  {
    id: 24,
    textRu: 'Врач сообщил, что в связи с болезнью нужно регулярно сдавать анализы. Будете ли вы точно выполнять эту рекомендацию?',
    textKz: 'Дәрігер ауруға байланысты үнемі талдау тапсыру қажет екенін хабарлады. Бұл ұсынысты дәл орындайсыз ба?',
    textEn: 'Your doctor said you need to regularly take tests due to your illness. Will you strictly follow this recommendation?',
    type: 'intention',
  },
  {
    id: 25,
    textRu: 'Врач сообщил, что в связи с болезнью нужно регулярно приходить на приём. Будете ли вы точно выполнять эту рекомендацию?',
    textKz: 'Дәрігер ауруға байланысты үнемі қабылдауға келу қажет екенін хабарлады. Бұл ұсынысты дәл орындайсыз ба?',
    textEn: 'Your doctor said you need to regularly come for appointments due to your illness. Will you strictly follow this recommendation?',
    type: 'intention',
  },
];

export const ANSWER_OPTIONS = {
  difficulty: {
    ru: ['Очень сложно', 'Достаточно сложно', 'Скорее сложно, чем не сложно', 'Скорее не сложно, чем сложно', 'Почти не сложно', 'Совершенно не сложно'],
    kz: ['Өте қиын', 'Жеткілікті қиын', 'Қиынырақ', 'Қиын емесірек', 'Дерлік қиын емес', 'Мүлдем қиын емес'],
    en: ['Very difficult', 'Quite difficult', 'Rather difficult', 'Rather not difficult', 'Almost not difficult', 'Not difficult at all'],
  },
  importance: {
    ru: ['Совершенно не важно', 'Почти не важно', 'Скорее не важно, чем важно', 'Скорее важно, чем не важно', 'Достаточно важно', 'Очень важно'],
    kz: ['Мүлдем маңызды емес', 'Дерлік маңызды емес', 'Маңызды емесірек', 'Маңыздырақ', 'Жеткілікті маңызды', 'Өте маңызды'],
    en: ['Not important at all', 'Almost not important', 'Rather not important', 'Rather important', 'Quite important', 'Very important'],
  },
  intention: {
    ru: ['Ни за что не буду', 'Вероятнее всего не буду', 'Скорее не буду, чем буду', 'Скорее буду, чем не буду', 'Вероятнее всего буду', 'Обязательно буду'],
    kz: ['Мүлдем орындамаймын', 'Орындамауым ықтимал', 'Орындамауым мүмкін', 'Орындауым мүмкін', 'Орындауым ықтимал', 'Міндетті түрде орындаймын'],
    en: ['Will never do it', 'Most likely will not', 'Rather will not', 'Rather will', 'Most likely will', 'Will definitely do it'],
  },
};

export const getKOP25Result = (score, language) => {
  if (language === 'ru') {
    if (score <= 58) return { level: 'low', label: 'Низкая приверженность', desc: 'Рекомендуется обсудить с врачом важность соблюдения назначений и разработать совместный план лечения.', color: '#E57373' };
    if (score <= 107) return { level: 'medium', label: 'Средняя приверженность', desc: 'Вы в целом готовы следовать рекомендациям. Есть области, где можно улучшить соблюдение назначений.', color: '#FFB74D' };
    return { level: 'high', label: 'Высокая приверженность', desc: 'Отлично! Вы демонстрируете высокую готовность следовать рекомендациям врача.', color: '#4CAF50' };
  }
  if (language === 'kz') {
    if (score <= 58) return { level: 'low', label: 'Төмен сәйкестік', desc: 'Тағайындауларды сақтаудың маңыздылығын дәрігермен талқылау ұсынылады.', color: '#E57373' };
    if (score <= 107) return { level: 'medium', label: 'Орташа сәйкестік', desc: 'Жалпы ұсыныстарды орындауға дайынсыз. Жетілдіруге болатын тұстар бар.', color: '#FFB74D' };
    return { level: 'high', label: 'Жоғары сәйкестік', desc: 'Керемет! Дәрігер ұсыныстарын орындауға жоғары дайындық танытасыз.', color: '#4CAF50' };
  }
  if (score <= 58) return { level: 'low', label: 'Low adherence', desc: 'It is recommended to discuss the importance of following prescriptions with your doctor and develop a joint treatment plan.', color: '#E57373' };
  if (score <= 107) return { level: 'medium', label: 'Medium adherence', desc: 'You are generally willing to follow recommendations. There are areas where adherence can be improved.', color: '#FFB74D' };
  return { level: 'high', label: 'High adherence', desc: 'Excellent! You demonstrate high willingness to follow your doctor\'s recommendations.', color: '#4CAF50' };
};