import React, { useState, useContext } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, StyleSheet,
  KeyboardAvoidingView, Platform, ScrollView, Image,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LanguageContext } from '../LanguageContext';

const C = {
  primary: '#8AC1DF',
  primaryMid: '#8AC1DF',
  primarySoft: '#6FAFD1',
  accentLight: '#EAF4FB',
  background: '#F7FBFE',
  titleText: '#23404F',
  bodyText: '#23404F',
  secondaryText: '#7F9AA8',
  white: '#FFFFFF',
  border: '#D9EAF4',
  error: '#E74C3C',
  errorBg: '#FDECEA',
};

const LANGS = [
  { code: 'ru', label: 'РУС' },
  { code: 'kz', label: 'ҚАЗ' },
  { code: 'en', label: 'ENG' },
];

const LABELS = {
  ru: {
    subtitle: 'Ваш помощник в реабилитации',
    firstName: 'Имя', lastName: 'Фамилия', age: 'Возраст',
    firstNamePh: 'Введите ваше имя', lastNamePh: 'Введите вашу фамилию', agePh: 'Введите ваш возраст',
    btn: 'Начать',
    errFirst: 'Пожалуйста, введите имя', errLast: 'Пожалуйста, введите фамилию',
    errAge: 'Пожалуйста, введите возраст', errAgeInvalid: 'Введите корректный возраст (1–120)',
  },
  kz: {
    subtitle: 'Сіздің оңалтудағы көмекшіңіз',
    firstName: 'Аты', lastName: 'Тегі', age: 'Жасы',
    firstNamePh: 'Атыңызды енгізіңіз', lastNamePh: 'Тегіңізді енгізіңіз', agePh: 'Жасыңызды енгізіңіз',
    btn: 'Бастау',
    errFirst: 'Атыңызды енгізіңіз', errLast: 'Тегіңізді енгізіңіз',
    errAge: 'Жасыңызды енгізіңіз', errAgeInvalid: 'Дұрыс жас енгізіңіз (1–120)',
  },
  en: {
    subtitle: 'Your rehabilitation companion',
    firstName: 'First name', lastName: 'Last name', age: 'Age',
    firstNamePh: 'Enter your first name', lastNamePh: 'Enter your last name', agePh: 'Enter your age',
    btn: 'Get started',
    errFirst: 'Please enter your first name', errLast: 'Please enter your last name',
    errAge: 'Please enter your age', errAgeInvalid: 'Enter a valid age (1–120)',
  },
};

export default function LoginScreen({ onLogin }) {
  const { language, setLanguage } = useContext(LanguageContext);
  const l = LABELS[language] || LABELS.ru;

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [age, setAge] = useState('');
  const [errors, setErrors] = useState({});

  const clearError = (key) => setErrors(e => ({ ...e, [key]: null }));

  const handleStart = () => {
    const newErrors = {};
    if (!firstName.trim()) newErrors.firstName = l.errFirst;
    if (!lastName.trim()) newErrors.lastName = l.errLast;
    if (!age.trim()) {
      newErrors.age = l.errAge;
    } else {
      const n = parseInt(age, 10);
      if (isNaN(n) || n < 1 || n > 120) newErrors.age = l.errAgeInvalid;
    }
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;
    onLogin({ firstName: firstName.trim(), lastName: lastName.trim(), age: parseInt(age, 10) });
  };

  const fields = [
    { key: 'firstName', label: l.firstName, ph: l.firstNamePh, value: firstName, set: setFirstName, icon: 'person-outline', kb: 'default' },
    { key: 'lastName', label: l.lastName, ph: l.lastNamePh, value: lastName, set: setLastName, icon: 'people-outline', kb: 'default' },
    { key: 'age', label: l.age, ph: l.agePh, value: age, set: setAge, icon: 'calendar-outline', kb: 'numeric' },
  ];

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
        <View style={styles.content}>

          {/* Language buttons */}
          <View style={styles.langRow}>
            {LANGS.map((lang) => (
              <TouchableOpacity
                key={lang.code}
                style={[styles.langBtn, language === lang.code && styles.langBtnActive]}
                onPress={() => setLanguage(lang.code)}
                activeOpacity={0.8}
              >
                <Text style={[styles.langBtnText, language === lang.code && styles.langBtnTextActive]}>
                  {lang.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Logo */}
          <View style={styles.logoContainer}>
            <Image source={{ uri: 'data:image/png;base64,/9j/4AAQSkZJRgABAQAASABIAAD/4QBMRXhpZgAATU0AKgAAAAgAAYdpAAQAAAABAAAAGgAAAAAAA6ABAAMAAAABAAEAAKACAAQAAAABAAABfKADAAQAAAABAAABYAAAAAD/7QA4UGhvdG9zaG9wIDMuMAA4QklNBAQAAAAAAAA4QklNBCUAAAAAABDUHYzZjwCyBOmACZjs+EJ+/8AAEQgBYAF8AwEiAAIRAQMRAf/EAB8AAAEFAQEBAQEBAAAAAAAAAAABAgMEBQYHCAkKC//EALUQAAIBAwMCBAMFBQQEAAABfQECAwAEEQUSITFBBhNRYQcicRQygZGhCCNCscEVUtHwJDNicoIJChYXGBkaJSYnKCkqNDU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6g4SFhoeIiYqSk5SVlpeYmZqio6Slpqeoqaqys7S1tre4ubrCw8TFxsfIycrS09TV1tfY2drh4uPk5ebn6Onq8fLz9PX29/j5+v/EAB8BAAMBAQEBAQEBAQEAAAAAAAABAgMEBQYHCAkKC//EALURAAIBAgQEAwQHBQQEAAECdwABAgMRBAUhMQYSQVEHYXETIjKBCBRCkaGxwQkjM1LwFWJy0QoWJDThJfEXGBkaJicoKSo1Njc4OTpDREVGR0hJSlNUVVZXWFlaY2RlZmdoaWpzdHV2d3h5eoKDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uLj5OXm5+jp6vLz9PX29/j5+v/bAEMAAQEBAQEBAgEBAgMCAgIDBAMDAwMEBgQEBAQEBgcGBgYGBgYHBwcHBwcHBwgICAgICAkJCQkJCwsLCwsLCwsLC//bAEMBAgICAwMDBQMDBQsIBggLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLC//dAAQAGP/aAAwDAQACEQMRAD8A/vy3tRvam0UAO3tRvam0UAO3tRvam0UAO3tRvam0UAO3tRvam0UAO3tRvam0UAO3tRvam0UAO3tRvam0UAO3tRvam0UAO3tRvam0UAO3tRvam0UAO3tRvam0UAO3tRvam0UAO3tRvam0UAO3tRvam0UAO3tRvam0UAO3tRvam0UAO3tRvam0UAO3tRvam0UAO3tRvam0UAO3tRvam0UAO3tRvam0UAO3tRvam0UAO3tUqnIzUFTJ92gD/9D+/CiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKmT7tQ1Mn3aAP//R/vwooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACpk+7UNTJ92gD//0v78KKKKACiiigAooooAKKKKACiiigAooooAKKKCccmgAopu9fUUb19RQA6im719RRvX1FADqKbvX1FG9fUUAOopNy+tJvX1FADqKbvX1FG9fUUAOopnmR/3h+dHmR/3h+dAD6Kb5iHoRTgc80AFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFTJ92oamT7tAH/9P+/CiiigAooooAKKKKACiiigAooooAKKKKACvgv/gpB8aNa+CH7L2teJfDF21lqdxi3tpUOGWRgSCMc9q+9K/LD/gqT+zZ8a/2k/hvpfhv4SJHOtpOJ7iFyQzEBgMYBzwa3wyi6sebY8PiWeIjlmIeFi3U5Wlbe700P5sv+G7P2tkH/I63/wD38f8A+KqE/t3/ALWY/wCZ1v8A/v6//wAVVP4q/sT/ALUPwitDqHjPwneR2iDLTRruQAdz3r5BkdlkKNwRwQeor6BU6UtYpM/mavi82w8uTEVKkX5uS/M+zk/bv/a1HA8a33/fx/8A4qkb9ur9rY/8zrfj/tq//wAVXxokvocVaWX3p/V4diFm2O/5/wA//An/AJn1+v7dP7W4OD41v/8Av6//AMVUw/bu/a2HH/Ca33/fx/8A4qvj0yr2pBKKPYQ/lE83x3/QRP8A8Cf+Z9hj9u79rU/8zrff9/X/APiqk/4bv/ay/wCh0v8A/v6//wAVXxz5gxwa3dJ0TWdakEOjWk107dFjQmm6EP5UZf2vj27KvP8A8CZ9TH9uz9rM/wDM634/7av/APFUo/bn/azPJ8a3/wD39f8A+KrzPRP2b/j34iZF0fwlqM/mfd2x8H8zXT6h+yH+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pMmkXBmdp84YFXHGFb+9XXf8Ex/2H/FH7DPwiv8A4eeK9Uh1W4u7yS5EkOcAOF45Vf7tY1MXTll/s3L373t8z6LDZDiaPE31uFK1BQ5U9LaRSsYH/BZwkf8ABPLx2R/z7n/0B6/nw/4N0mdv2n/EOOg0hf8A0alf1Q/t0fs6ax+1b+zL4j+Bug3kdhd61CY455fuqSrDJ4Pr6V+Z3/BLv/gkn8Q/2EfixqvxD8X+IrbVor+yFqscGcqQ6tnlV9KeDxdGGAq0pS957I6s4ynFVs9wuLpwvTja77bn71r0paQDAxS14LPuwooooAKKKKACpk+7UNTJ92gD/9D+/CiiigAooooAKKKKACiiigAooooAK/nC/wCC+PwI+MPxvh8BaX8JtCuNZnjuZPMEI4TKOBk9BX9HtGBnPeurBYqWHrRrRV2jyc8ymGZ4KeCqScYytqt9Hc/KP/gjx+zv8T/2bv2ToPB3xasf7O1We9nuDAWDFUkwRkqSK/Vyiis69Z1qkqkt3qdOW4CGCwtPC0m3GCSV99AooorE7QooooAKKKKACv4zv+Cmf7IP7Sfx5/bl16b4XeF7rUbWeK2VbjASLIQA/MxA4+tf2Y0AbeRxmu/L8fLCVHUgru1tTwOIuH6Wb4eOHrTcYp303PHP2e/C+s+Cvgn4Z8KeIY/KvrCxjimTOcOOo4r2OiiuKcuaTk+p7dGkqdONOOySX3BRRRUmgUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFTJ92oamT7tAH/0f78KKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAqZPu1DUyfdoA//9L+/CiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKmT7tQ1Mn3aAP//T/vwooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACpk+7UNTJ92gD//1P78KKdsajY1ADaKdsajY1ADaKdsajY1ADaKdsajY1ADaKdsajY1ADaKdsajY1ADaKdsajY1ADaKdsajY1ADaKdsajY1ADaKdsajY1ADaKdsajY1ADaKdsajY1ADaKdsajY1ADaKdsajY1ADaKdsajY1ADaKdsajY1ADaKdsajY1ADaKdsajY1ADaKdsajY1ADaKdsajY1ADaKdsajY1ADaKdsajY1ADaKdsajY1ADamT7tR7GqVRgYoA//Z' }} style={styles.logoImage} resizeMode="contain" />
            <Text style={styles.subtitle}>{l.subtitle}</Text>
          </View>

          {/* Fields */}
          {fields.map((f) => (
            <View key={f.key} style={styles.fieldBlock}>
              <Text style={styles.label}>{f.label}</Text>
              <View style={[styles.inputWrapper, errors[f.key] && styles.inputWrapperError]}>
                <Ionicons name={f.icon} size={20} color={errors[f.key] ? C.error : C.secondaryText} style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  placeholder={f.ph}
                  value={f.value}
                  onChangeText={(v) => { f.set(v); clearError(f.key); }}
                  keyboardType={f.kb}
                  autoCapitalize={f.key === 'age' ? 'none' : 'words'}
                  placeholderTextColor={C.secondaryText}
                />
              </View>
              {errors[f.key] ? <Text style={styles.errorText}>{errors[f.key]}</Text> : null}
            </View>
          ))}

          <TouchableOpacity style={styles.startButton} onPress={handleStart} activeOpacity={0.85}>
            <Text style={styles.startButtonText}>{l.btn}</Text>
            <Ionicons name="arrow-forward" size={20} color={C.white} />
          </TouchableOpacity>

        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: C.background },
  scroll: { flexGrow: 1 },
  content: { flex: 1, maxWidth: 448, width: '100%', alignSelf: 'center', padding: 24, paddingBottom: 40 },
  langRow: { flexDirection: 'row', justifyContent: 'flex-end', gap: 8, marginBottom: 16, marginTop: 8 },
  langBtn: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, borderWidth: 1.5, borderColor: C.primaryMid },
  langBtnActive: { backgroundColor: C.primaryMid },
  langBtnText: { color: C.primaryMid, fontWeight: '700', fontSize: 13, letterSpacing: 0.5 },
  langBtnTextActive: { color: C.white },
  logoContainer: { alignItems: 'center', marginTop: 4, marginBottom: 32 },
  logoImage: { width: 180, height: 180, marginBottom: 8 },
  subtitle: { fontSize: 15, color: C.secondaryText, textAlign: 'center' },
  fieldBlock: { marginBottom: 16 },
  label: { fontSize: 14, fontWeight: '600', color: C.titleText, marginBottom: 8 },
  inputWrapper: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: C.white, borderRadius: 14, borderWidth: 1.5, borderColor: C.border,
    paddingHorizontal: 14,
    shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.04, shadowRadius: 4, elevation: 1,
  },
  inputWrapperError: { borderColor: C.error, backgroundColor: C.errorBg },
  inputIcon: { marginRight: 10 },
  input: { flex: 1, paddingVertical: 16, fontSize: 16, color: C.bodyText },
  errorText: { fontSize: 12, color: C.error, marginTop: 5, marginLeft: 4 },
  startButton: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    backgroundColor: C.primary, borderRadius: 16, padding: 18, marginTop: 8, gap: 10,
    shadowColor: C.primary, shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.35, shadowRadius: 12, elevation: 6,
  },
  startButtonText: { color: C.white, fontSize: 18, fontWeight: '700', letterSpacing: 0.3 },
});