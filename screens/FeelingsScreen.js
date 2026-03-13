import React, { useState, useContext, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, TextInput, StyleSheet, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { LanguageContext, translations } from '../LanguageContext';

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

const feelingLevels = [
  { value: 1, emoji: '😢', labelRu: 'Очень плохо', labelKz: 'Өте жаман', labelEn: 'Very bad', color: '#E57373' },
  { value: 2, emoji: '😕', labelRu: 'Плохо', labelKz: 'Жаман', labelEn: 'Bad', color: '#FFB74D' },
  { value: 3, emoji: '😐', labelRu: 'Нормально', labelKz: 'Қалыпты', labelEn: 'Neutral', color: '#90CAF9' },
  { value: 4, emoji: '🙂', labelRu: 'Хорошо', labelKz: 'Жақсы', labelEn: 'Good', color: '#81C784' },
  { value: 5, emoji: '😊', labelRu: 'Отлично', labelKz: 'Өте жақсы', labelEn: 'Excellent', color: '#4CAF50' },
];

export default function FeelingsScreen({ navigation }) {
  const { language } = useContext(LanguageContext);
  const t = translations[language];
  const [selectedFeeling, setSelectedFeeling] = useState(null);
  const [notes, setNotes] = useState('');

  useEffect(() => {
    navigation.setOptions({ title: t.howDoYouFeel });
  }, [language]);

  const getLabel = (level) => {
    if (language === 'kz') return level.labelKz;
    if (language === 'en') return level.labelEn;
    return level.labelRu;
  };

  const handleSave = async () => {
    if (!selectedFeeling) { Alert.alert(t.attention, t.selectFeeling); return; }
    try {
      const record = { date: new Date().toISOString(), feeling: selectedFeeling, notes };
      const existing = await AsyncStorage.getItem('feelingsRecords');
      const records = existing ? JSON.parse(existing) : [];
      records.push(record);
      await AsyncStorage.setItem('feelingsRecords', JSON.stringify(records));
      Alert.alert(t.success, t.feelingSaved, [{ text: t.ok, onPress: () => navigation.goBack() }]);
    } catch (e) { console.log(e); }
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.content}>
        <View style={styles.card}>
          <Text style={styles.question}>{t.howDoYouFeel}</Text>
          <View style={styles.scaleContainer}>
            {feelingLevels.map((level) => {
              const selected = selectedFeeling === level.value;
              return (
                <TouchableOpacity
                  key={level.value}
                  style={[styles.feelingButton, selected && { borderColor: level.color, backgroundColor: level.color + '14' }]}
                  onPress={() => setSelectedFeeling(level.value)}
                  activeOpacity={0.75}
                >
                  <Text style={styles.emoji}>{level.emoji}</Text>
                  <Text style={[styles.feelingLabel, selected && { color: level.color, fontWeight: '700' }]}>
                    {getLabel(level)}
                  </Text>
                  {selected && <View style={[styles.selectedDot, { backgroundColor: level.color }]} />}
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>{t.addNotes}</Text>
          <TextInput
            style={styles.textArea}
            placeholder={t.notesPlaceholder}
            value={notes}
            onChangeText={setNotes}
            multiline
            numberOfLines={5}
            textAlignVertical="top"
            placeholderTextColor={C.secondaryText}
          />
        </View>

        <TouchableOpacity style={styles.saveButton} onPress={handleSave} activeOpacity={0.85}>
          <Text style={styles.saveButtonText}>{t.saveFeeling}</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: C.background },
  content: { maxWidth: 448, width: '100%', alignSelf: 'center', padding: 16 },
  card: {
    backgroundColor: C.white, borderRadius: 20, padding: 20, marginBottom: 14,
    borderWidth: 1, borderColor: C.border,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.04, shadowRadius: 8, elevation: 2,
  },
  question: { fontSize: 18, fontWeight: '700', color: C.titleText, marginBottom: 18, textAlign: 'center' },
  scaleContainer: { gap: 10 },
  feelingButton: {
    backgroundColor: C.accentLight, borderRadius: 14, padding: 14,
    flexDirection: 'row', alignItems: 'center', borderWidth: 1.5, borderColor: 'transparent',
  },
  emoji: { fontSize: 28, marginRight: 14 },
  feelingLabel: { fontSize: 15, color: C.bodyText, flex: 1 },
  selectedDot: { width: 10, height: 10, borderRadius: 5 },
  cardTitle: { fontSize: 16, fontWeight: '700', color: C.titleText, marginBottom: 12 },
  textArea: {
    backgroundColor: C.background, borderRadius: 12, padding: 14,
    fontSize: 15, color: C.bodyText, minHeight: 110, borderWidth: 1, borderColor: C.border,
  },
  saveButton: {
    backgroundColor: C.primary, borderRadius: 16, padding: 18, alignItems: 'center', marginBottom: 32,
    shadowColor: C.primary, shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.3, shadowRadius: 10, elevation: 5,
  },
  saveButtonText: { color: C.white, fontSize: 17, fontWeight: '700' },
});