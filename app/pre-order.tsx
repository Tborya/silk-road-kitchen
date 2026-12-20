import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { useBooking } from './BookingContext';
import { formatUzs } from './data';

export default function PreOrderScreen() {
  const { draft, cart, updateQty, totalUzs, maxPrepMinutes, confirmBooking } = useBooking();
  const router = useRouter();

  const handleConfirm = () => {
    const booking = confirmBooking();
    router.replace({ pathname: '/booking-confirmed', params: { id: booking.id } });
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.summaryBox}>
        <Text style={styles.summaryTitle}>
          Table: {draft.date}, {draft.time} • {draft.guests} guests
        </Text>
      </View>

      {cart.length === 0 ? (
        <View style={styles.emptyBox}>
          <Text style={styles.emptyText}>No dishes added yet.</Text>
          <TouchableOpacity style={styles.secondaryBtn} onPress={() => router.push('/(tabs)/menu')}>
            <Text style={styles.secondaryBtnText}>Add dishes from Menu</Text>
          </TouchableOpacity>
        </View>
      ) : (
        cart.map((oi) => (
          <View key={oi.item.id} style={styles.itemCard}>
            <View style={{ flex: 1 }}>
              <Text style={styles.itemName}>{oi.item.name}</Text>
              <Text style={styles.itemPrice}>{formatUzs(oi.item.priceUzs * oi.quantity)}</Text>
            </View>
            <View style={styles.qtyRow}>
              <TouchableOpacity style={styles.qtyBtn} onPress={() => updateQty(oi.item.id, -1)}>
                <Text style={styles.qtyBtnText}>−</Text>
              </TouchableOpacity>
              <Text style={styles.qtyVal}>{oi.quantity}</Text>
              <TouchableOpacity style={styles.qtyBtn} onPress={() => updateQty(oi.item.id, 1)}>
                <Text style={styles.qtyBtnText}>+</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))
      )}

      <View style={styles.totalBox}>
        <Text style={styles.totalLabel}>Total: {formatUzs(totalUzs)}</Text>
        {maxPrepMinutes > 0 && (
          <Text style={styles.prepHint}>
            Kitchen starts cooking {maxPrepMinutes} min before {draft.time} so everything is ready!
          </Text>
        )}
      </View>

      <TouchableOpacity style={styles.primaryBtn} onPress={handleConfirm}>
        <Text style={styles.primaryBtnText}>Confirm booking</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, backgroundColor: '#f8fafc', flexGrow: 1 },
  summaryBox: { backgroundColor: '#e0ecff', padding: 14, borderRadius: 12, marginBottom: 16 },
  summaryTitle: { fontSize: 16, fontWeight: '700', color: '#1e3a8a' },
  emptyBox: { alignItems: 'center', paddingVertical: 28 },
  emptyText: { fontSize: 16, color: '#475569', marginBottom: 14 },
  itemCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  itemName: { fontSize: 17, fontWeight: '700', color: '#0f172a' },
  itemPrice: { fontSize: 15, color: '#475569', marginTop: 2 },
  qtyRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  qtyBtn: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: '#dbeafe',
    alignItems: 'center',
    justifyContent: 'center',
  },
  qtyBtnText: { fontSize: 22, fontWeight: '700', color: '#1d4ed8' },
  qtyVal: { fontSize: 18, fontWeight: '700', minWidth: 20, textAlign: 'center' },
  totalBox: {
    backgroundColor: '#ffffff',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    marginTop: 12,
    marginBottom: 20,
  },
  totalLabel: { fontSize: 20, fontWeight: '800', color: '#0f172a' },
  prepHint: { fontSize: 14, color: '#1d4ed8', marginTop: 6 },
  primaryBtn: {
    backgroundColor: '#1d4ed8',
    minHeight: 58,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryBtnText: { color: '#ffffff', fontSize: 18, fontWeight: '700' },
  secondaryBtn: {
    borderWidth: 2,
    borderColor: '#1d4ed8',
    minHeight: 52,
    paddingHorizontal: 20,
    borderRadius: 12,
    justifyContent: 'center',
  },
  secondaryBtnText: { color: '#1d4ed8', fontSize: 16, fontWeight: '700' },
});
