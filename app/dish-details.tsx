import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { MENU_ITEMS, formatUzs } from './data';
import { useBooking } from './BookingContext';

export default function DishDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { addToCart } = useBooking();

  const dish = MENU_ITEMS.find((i) => i.id === id) || MENU_ITEMS[0];

  const handleAdd = () => {
    addToCart(dish);
    router.back();
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.imageBox}>
        <Text style={styles.emoji}>🍽️</Text>
      </View>
      <Text style={styles.title}>{dish.name}</Text>
      <Text style={styles.meta}>
        {formatUzs(dish.priceUzs)} • Prep time: {dish.prepMinutes} min
      </Text>
      <Text style={styles.desc}>{dish.description}</Text>

      <TouchableOpacity style={styles.primaryBtn} onPress={handleAdd}>
        <Text style={styles.primaryBtnText}>Add to pre-order</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, backgroundColor: '#f8fafc', flexGrow: 1 },
  imageBox: {
    height: 200,
    borderRadius: 16,
    backgroundColor: '#e0ecff',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  emoji: { fontSize: 64 },
  title: { fontSize: 26, fontWeight: '800', color: '#0f172a', marginBottom: 8 },
  meta: { fontSize: 18, fontWeight: '700', color: '#1d4ed8', marginBottom: 14 },
  desc: { fontSize: 16, color: '#334155', lineHeight: 24, marginBottom: 28 },
  primaryBtn: {
    backgroundColor: '#1d4ed8',
    minHeight: 58,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryBtnText: { color: '#ffffff', fontSize: 18, fontWeight: '700' },
});
