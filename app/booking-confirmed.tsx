import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';

export default function BookingConfirmedScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.check}>✅</Text>
      <Text style={styles.title}>Booking Confirmed!</Text>
      <Text style={styles.code}>{id || '#SRK-104'}</Text>
      <Text style={styles.sub}>
        Your table is reserved and the kitchen has received your pre-order.
      </Text>
      <TouchableOpacity style={styles.primaryBtn} onPress={() => router.replace('/(tabs)/bookings')}>
        <Text style={styles.primaryBtnText}>View my bookings</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8fafc', alignItems: 'center', justifyContent: 'center', padding: 24 },
  check: { fontSize: 64, marginBottom: 16 },
  title: { fontSize: 28, fontWeight: '800', color: '#0f172a', marginBottom: 8 },
  code: { fontSize: 22, fontWeight: '700', color: '#1d4ed8', marginBottom: 12 },
  sub: { fontSize: 16, color: '#475569', textAlign: 'center', marginBottom: 32, lineHeight: 22 },
  primaryBtn: {
    backgroundColor: '#1d4ed8',
    minHeight: 58,
    paddingHorizontal: 32,
    borderRadius: 14,
    justifyContent: 'center',
  },
  primaryBtnText: { color: '#ffffff', fontSize: 18, fontWeight: '700' },
});
