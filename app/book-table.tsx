import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { DATES, TIME_SLOTS, isTableFree } from './data';
import { useBooking } from './BookingContext';

export default function BookTableScreen() {
  const { draft, setDraft } = useBooking();
  const router = useRouter();
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleContinue = () => {
    if (!isTableFree(draft.date, draft.time, draft.guests)) {
      setErrorMsg('No free table at that time for this group. Please choose another time.');
      return;
    }
    setErrorMsg(null);
    router.push('/pre-order');
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.label}>Date</Text>
      <View style={styles.row}>
        {DATES.map((d) => (
          <TouchableOpacity
            key={d}
            style={[styles.option, draft.date === d && styles.optionActive]}
            onPress={() => setDraft((p) => ({ ...p, date: d }))}
          >
            <Text style={[styles.optionText, draft.date === d && styles.optionTextActive]}>{d}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.label}>Time</Text>
      <View style={styles.row}>
        {TIME_SLOTS.map((t) => (
          <TouchableOpacity
            key={t}
            style={[styles.option, draft.time === t && styles.optionActive]}
            onPress={() => setDraft((p) => ({ ...p, time: t }))}
          >
            <Text style={[styles.optionText, draft.time === t && styles.optionTextActive]}>{t}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.label}>Number of guests</Text>
      <View style={styles.counterRow}>
        <TouchableOpacity
          style={styles.counterBtn}
          onPress={() => setDraft((p) => ({ ...p, guests: Math.max(1, p.guests - 1) }))}
        >
          <Text style={styles.counterBtnText}>−</Text>
        </TouchableOpacity>
        <Text style={styles.counterVal}>{draft.guests}</Text>
        <TouchableOpacity
          style={styles.counterBtn}
          onPress={() => setDraft((p) => ({ ...p, guests: Math.min(12, p.guests + 1) }))}
        >
          <Text style={styles.counterBtnText}>+</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.label}>Your name</Text>
      <TextInput
        style={styles.input}
        placeholder="e.g. Aziz"
        value={draft.customerName}
        onChangeText={(text) => setDraft((p) => ({ ...p, customerName: text }))}
      />

      <Text style={styles.label}>Phone number</Text>
      <TextInput
        style={styles.input}
        placeholder="+998 90 123 45 67"
        keyboardType="phone-pad"
        value={draft.phone}
        onChangeText={(text) => setDraft((p) => ({ ...p, phone: text }))}
      />

      {errorMsg && <Text style={styles.errorText}>{errorMsg}</Text>}

      <TouchableOpacity style={styles.primaryBtn} onPress={handleContinue}>
        <Text style={styles.primaryBtnText}>Continue to pre-order</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, backgroundColor: '#f8fafc', flexGrow: 1 },
  label: { fontSize: 17, fontWeight: '700', color: '#0f172a', marginBottom: 8, marginTop: 12 },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  option: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: '#e2e8f0',
  },
  optionActive: { backgroundColor: '#1d4ed8' },
  optionText: { fontSize: 16, fontWeight: '600', color: '#1e293b' },
  optionTextActive: { color: '#ffffff' },
  counterRow: { flexDirection: 'row', alignItems: 'center', gap: 20, marginVertical: 4 },
  counterBtn: {
    width: 52,
    height: 52,
    borderRadius: 12,
    backgroundColor: '#dbeafe',
    alignItems: 'center',
    justifyContent: 'center',
  },
  counterBtnText: { fontSize: 26, fontWeight: '700', color: '#1d4ed8' },
  counterVal: { fontSize: 24, fontWeight: '800', color: '#0f172a', minWidth: 32, textAlign: 'center' },
  input: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 12,
    paddingHorizontal: 14,
    minHeight: 52,
    fontSize: 16,
  },
  errorText: { color: '#dc2626', fontSize: 15, fontWeight: '600', marginTop: 14 },
  primaryBtn: {
    backgroundColor: '#1d4ed8',
    minHeight: 58,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 24,
  },
  primaryBtnText: { color: '#ffffff', fontSize: 18, fontWeight: '700' },
});
