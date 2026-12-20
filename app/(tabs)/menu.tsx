import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { Category, MENU_ITEMS, formatUzs } from '../data';
import { useBooking } from '../BookingContext';

const CATEGORIES: Category[] = ['All', 'Plov', 'Salads', 'Drinks'];

export default function MenuScreen() {
  const [category, setCategory] = useState<Category>('All');
  const router = useRouter();
  const { addToCart, cart, totalUzs } = useBooking();

  const filtered = category === 'All' ? MENU_ITEMS : MENU_ITEMS.filter((i) => i.category === category);
  const itemCount = cart.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <View style={styles.screen}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>
        {CATEGORIES.map((cat) => (
          <TouchableOpacity
            key={cat}
            style={[styles.chip, category === cat && styles.chipActive]}
            onPress={() => setCategory(cat)}
          >
            <Text style={[styles.chipText, category === cat && styles.chipTextActive]}>{cat}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <ScrollView contentContainerStyle={styles.list}>
        {filtered.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={styles.card}
            onPress={() => router.push({ pathname: '/dish-details', params: { id: item.id } })}
          >
            <View style={{ flex: 1 }}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.meta}>
                {formatUzs(item.priceUzs)} • {item.prepMinutes} min
              </Text>
            </View>
            <TouchableOpacity style={styles.addBtn} onPress={() => addToCart(item)}>
              <Text style={styles.addBtnText}>+ Add</Text>
            </TouchableOpacity>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {itemCount > 0 && (
        <TouchableOpacity style={styles.cartBar} onPress={() => router.push('/pre-order')}>
          <Text style={styles.cartBarText}>
            Pre-order ({itemCount}) • {formatUzs(totalUzs)}
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#f8fafc' },
  chips: { paddingHorizontal: 16, paddingVertical: 12, gap: 8 },
  chip: {
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: '#e2e8f0',
    marginRight: 8,
  },
  chipActive: { backgroundColor: '#1d4ed8' },
  chipText: { fontSize: 15, fontWeight: '600', color: '#1e293b' },
  chipTextActive: { color: '#ffffff' },
  list: { padding: 16, paddingBottom: 90 },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  name: { fontSize: 18, fontWeight: '700', color: '#0f172a' },
  meta: { fontSize: 15, color: '#475569', marginTop: 4 },
  addBtn: {
    backgroundColor: '#dbeafe',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 10,
  },
  addBtnText: { color: '#1d4ed8', fontSize: 16, fontWeight: '700' },
  cartBar: {
    position: 'absolute',
    left: 16,
    right: 16,
    bottom: 16,
    backgroundColor: '#1d4ed8',
    minHeight: 56,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cartBarText: { color: '#ffffff', fontSize: 17, fontWeight: '700' },
});
