import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';

export default function HomeScreen() {
  const router = useRouter();

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.heroPlaceholder}>
        <Text style={styles.heroEmoji}>🍛</Text>
        <Text style={styles.heroTitle}>Silk Road Kitchen</Text>
        <Text style={styles.heroSub}>Traditional Uzbek Cuisine • Tashkent</Text>
      </View>

      <View style={styles.infoCard}>
        <Text style={styles.hoursLabel}>Open daily 11:00–23:00</Text>
        <Text style={styles.desc}>
          Busy Friday & Saturday nights? Book your table and pre-order plov in advance so it is hot and ready when you arrive.
        </Text>
      </View>

      <TouchableOpacity style={styles.primaryBtn} onPress={() => router.push('/book-table')}>
        <Text style={styles.primaryBtnText}>Book a table</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.secondaryBtn} onPress={() => router.push('/(tabs)/menu')}>
        <Text style={styles.secondaryBtnText}>View menu</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, backgroundColor: '#f8fafc', flexGrow: 1 },
  heroPlaceholder: {
    height: 190,
    backgroundColor: '#e0ecff',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#bfdbfe',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
    padding: 16,
  },
  heroEmoji: { fontSize: 48, marginBottom: 8 },
  heroTitle: { fontSize: 26, fontWeight: '800', color: '#0f172a' },
  heroSub: { fontSize: 15, color: '#334155', marginTop: 4 },
  infoCard: {
    backgroundColor: '#ffffff',
    borderRadius: 14,
    padding: 16,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  hoursLabel: { fontSize: 17, fontWeight: '700', color: '#1d4ed8', marginBottom: 6 },
  desc: { fontSize: 16, color: '#334155', lineHeight: 22 },
  primaryBtn: {
    backgroundColor: '#1d4ed8',
    minHeight: 58,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  primaryBtnText: { color: '#ffffff', fontSize: 18, fontWeight: '700' },
  secondaryBtn: {
    backgroundColor: '#ffffff',
    minHeight: 58,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#1d4ed8',
  },
  secondaryBtnText: { color: '#1d4ed8', fontSize: 18, fontWeight: '700' },
});
