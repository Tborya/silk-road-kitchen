import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { useBooking } from '../BookingContext';
import { formatUzs } from '../data';

export default function BookingsScreen() {
  const { bookings, cancelBooking } = useBooking();
  const router = useRouter();

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {bookings.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyTitle}>No bookings yet</Text>
          <Text style={styles.emptySub}>Book a table and pre-order dishes so they are ready on arrival.</Text>
          <TouchableOpacity style={styles.primaryBtn} onPress={() => router.push('/book-table')}>
            <Text style={styles.primaryBtnText}>Book a table</Text>
          </TouchableOpacity>
        </View>
      ) : (
        bookings.map((b) => (
          <View key={b.id} style={styles.card}>
            <View style={styles.row}>
              <Text style={styles.code}>{b.id}</Text>
              <Text style={[styles.badge, b.status === 'cancelled' && styles.badgeCancelled]}>
                {b.status.toUpperCase()}
              </Text>
            </View>
            <Text style={styles.detail}>
              {b.date}, {b.time} • {b.guests} guests
            </Text>
            <Text style={styles.detail}>Name: {b.customerName}</Text>
            {b.items.length > 0 && (
              <View style={styles.itemsBox}>
                {b.items.map((oi) => (
                  <Text key={oi.item.id} style={styles.itemLine}>
                    • {oi.quantity}× {oi.item.name}
                  </Text>
                ))}
                <Text style={styles.total}>Total: {formatUzs(b.totalUzs)}</Text>
              </View>
            )}
            {b.status === 'confirmed' && (
              <TouchableOpacity style={styles.cancelBtn} onPress={() => cancelBooking(b.id)}>
                <Text style={styles.cancelBtnText}>Cancel booking</Text>
              </TouchableOpacity>
            )}
          </View>
        ))
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, backgroundColor: '#f8fafc', flexGrow: 1 },
  empty: { alignItems: 'center', justifyContent: 'center', paddingVertical: 60 },
  emptyTitle: { fontSize: 22, fontWeight: '700', color: '#0f172a', marginBottom: 8 },
  emptySub: { fontSize: 16, color: '#475569', textAlign: 'center', marginBottom: 24 },
  primaryBtn: {
    backgroundColor: '#1d4ed8',
    minHeight: 56,
    paddingHorizontal: 28,
    borderRadius: 14,
    justifyContent: 'center',
  },
  primaryBtnText: { color: '#ffffff', fontSize: 18, fontWeight: '700' },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 14,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  code: { fontSize: 18, fontWeight: '800', color: '#0f172a' },
  badge: {
    backgroundColor: '#dcfce7',
    color: '#166534',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    fontWeight: '700',
    fontSize: 12,
  },
  badgeCancelled: { backgroundColor: '#fee2e2', color: '#991b1b' },
  detail: { fontSize: 16, color: '#334155', marginBottom: 4 },
  itemsBox: { marginTop: 10, paddingTop: 10, borderTopWidth: 1, borderTopColor: '#e2e8f0' },
  itemLine: { fontSize: 15, color: '#1e293b', marginBottom: 2 },
  total: { fontSize: 16, fontWeight: '700', color: '#0f172a', marginTop: 6 },
  cancelBtn: {
    marginTop: 14,
    minHeight: 48,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: '#dc2626',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cancelBtnText: { color: '#dc2626', fontSize: 16, fontWeight: '700' },
});
