import React, { useState, useContext } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { LanguageContext, translations } from '../LanguageContext';
import { useFocusEffect } from '@react-navigation/native';

const C = {
  primary: '#8AC1DF',
  primaryMid: '#8AC1DF',
  primarySoft: '#6FAFD1',
  accentLight: '#EAF4FB',
  background: '#F7FBFE',
  titleText: '#23404F',
  bodyText: '#4E6978',
  secondaryText: '#7F9AA8',
  orange: '#F08A5D',
  white: '#FFFFFF',
  border: '#D9EAF4',
};

const feelingEmojis = { 1: '😢', 2: '😕', 3: '😐', 4: '🙂', 5: '😊' };
const feelingColors = { 1: '#E57373', 2: '#FFB74D', 3: '#90CAF9', 4: '#81C784', 5: '#4CAF50' };

export default function DiaryScreen({ navigation }) {
  const { language } = useContext(LanguageContext);
  const t = translations[language];
  const [records, setRecords] = useState([]);
  const [stats, setStats] = useState({ average: 0, total: 0 });

  useFocusEffect(React.useCallback(() => { loadRecords(); }, []));

  const loadRecords = async () => {
    try {
      const data = await AsyncStorage.getItem('feelingsRecords');
      if (data) {
        const parsed = JSON.parse(data);
        parsed.sort((a, b) => new Date(b.date) - new Date(a.date));
        setRecords(parsed);
        calculateStats(parsed);
      }
    } catch (e) { console.log(e); }
  };

  const calculateStats = (all) => {
    const sevenAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
    const recent = all.filter(r => new Date(r.date) >= sevenAgo);
    if (!recent.length) { setStats({ average: 0, total: 0 }); return; }
    const sum = recent.reduce((a, r) => a + r.feeling, 0);
    setStats({ average: (sum / recent.length).toFixed(1), total: recent.length });
  };

  const formatDate = (ds) => {
    const d = new Date(ds);
    const today = new Date();
    const yesterday = new Date(today); yesterday.setDate(today.getDate() - 1);
    if (d.toDateString() === today.toDateString()) return t.today_label;
    if (d.toDateString() === yesterday.toDateString()) return t.yesterday_label;
    const locale = language === 'ru' ? 'ru-RU' : language === 'kz' ? 'kk-KZ' : 'en-GB';
    return d.toLocaleDateString(locale, { day: 'numeric', month: 'long' });
  };

  const formatTime = (ds) => {
    const locale = language === 'ru' ? 'ru-RU' : language === 'kz' ? 'kk-KZ' : 'en-GB';
    return new Date(ds).toLocaleTimeString(locale, { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.content}>

        <View style={styles.statsCard}>
          <Text style={styles.statsTitle}>{t.statistics}</Text>
          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{stats.average || '—'}</Text>
              <Text style={styles.statLabel}>{t.averageFeeling}</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{stats.total}</Text>
              <Text style={styles.statLabel}>{t.totalRecords}</Text>
            </View>
          </View>
        </View>

        <TouchableOpacity style={styles.addButton} onPress={() => navigation.navigate('Feelings')}>
          <Ionicons name="add-circle" size={22} color={C.white} />
          <Text style={styles.addButtonText}>{t.goToFeelings}</Text>
        </TouchableOpacity>

        <Text style={styles.sectionTitle}>{t.myRecords}</Text>

        {records.length === 0 ? (
          <View style={styles.emptyCard}>
            <Ionicons name="document-text-outline" size={52} color={C.secondaryText} />
            <Text style={styles.emptyTitle}>{t.noRecords}</Text>
            <Text style={styles.emptyText}>{t.addFirstRecord}</Text>
          </View>
        ) : (
          records.map((record, index) => (
            <View key={index} style={styles.recordCard}>
              <View style={[styles.feelingDot, { backgroundColor: feelingColors[record.feeling] + '22' }]}>
                <Text style={{ fontSize: 28 }}>{feelingEmojis[record.feeling]}</Text>
              </View>
              <View style={styles.recordBody}>
                <View style={styles.recordTop}>
                  <Text style={styles.recordDate}>{formatDate(record.date)}</Text>
                  <Text style={styles.recordTime}>{formatTime(record.date)}</Text>
                </View>
                {record.notes ? <Text style={styles.recordNotes} numberOfLines={2}>{record.notes}</Text> : null}
              </View>
              <View style={[styles.recordLevel, { backgroundColor: feelingColors[record.feeling] }]}>
                <Text style={styles.recordLevelText}>{record.feeling}</Text>
              </View>
            </View>
          ))
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: C.background },
  content: { maxWidth: 448, width: '100%', alignSelf: 'center', padding: 16 },
  statsCard: {
    backgroundColor: C.primary, borderRadius: 20, padding: 22, marginBottom: 14,
    shadowColor: C.primary, shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.25, shadowRadius: 12, elevation: 6,
  },
  statsTitle: { fontSize: 14, fontWeight: '600', color: 'rgba(255,255,255,0.85)', marginBottom: 16, textAlign: 'center' },
  statsRow: { flexDirection: 'row', alignItems: 'center' },
  statItem: { flex: 1, alignItems: 'center' },
  statValue: { fontSize: 36, fontWeight: '800', color: C.white, marginBottom: 4 },
  statLabel: { fontSize: 13, color: 'rgba(255,255,255,0.8)', textAlign: 'center' },
  statDivider: { width: 1, height: 44, backgroundColor: 'rgba(255,255,255,0.25)' },
  addButton: {
    backgroundColor: C.primarySoft, borderRadius: 14, padding: 15,
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginBottom: 22, gap: 8,
    shadowColor: C.primaryMid, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8, elevation: 4,
  },
  addButtonText: { color: C.white, fontSize: 16, fontWeight: '700' },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: C.titleText, marginBottom: 12 },
  emptyCard: {
    backgroundColor: C.white, borderRadius: 18, padding: 40, alignItems: 'center',
    borderWidth: 1, borderColor: C.border,
  },
  emptyTitle: { fontSize: 17, fontWeight: '600', color: C.titleText, marginTop: 16, marginBottom: 8 },
  emptyText: { fontSize: 13, color: C.secondaryText, textAlign: 'center', lineHeight: 19 },
  recordCard: {
    backgroundColor: C.white, borderRadius: 16, padding: 14, marginBottom: 10,
    flexDirection: 'row', alignItems: 'center',
    borderWidth: 1, borderColor: C.border,
    shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.03, shadowRadius: 6, elevation: 1,
  },
  feelingDot: { width: 52, height: 52, borderRadius: 16, justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  recordBody: { flex: 1 },
  recordTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 },
  recordDate: { fontSize: 15, fontWeight: '600', color: C.titleText },
  recordTime: { fontSize: 12, color: C.secondaryText },
  recordNotes: { fontSize: 13, color: C.secondaryText, lineHeight: 18 },
  recordLevel: { width: 28, height: 28, borderRadius: 8, justifyContent: 'center', alignItems: 'center', marginLeft: 10 },
  recordLevelText: { color: C.white, fontWeight: '700', fontSize: 13 },
});