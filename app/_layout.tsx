import React from 'react';
import { Stack } from 'expo-router';
import { BookingProvider } from './BookingContext';

export default function RootLayout() {
  return (
    <BookingProvider>
      <Stack screenOptions={{ headerTitleStyle: { fontWeight: '700' }, headerTintColor: '#1d4ed8' }}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="dish-details" options={{ title: 'Dish Details' }} />
        <Stack.Screen name="book-table" options={{ title: 'Book a Table' }} />
        <Stack.Screen name="pre-order" options={{ title: 'Pre-order' }} />
        <Stack.Screen name="booking-confirmed" options={{ title: 'Confirmed', headerBackVisible: false }} />
      </Stack>
    </BookingProvider>
  );
}
