import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../constants/colors';

export default function TabScreen({ name, message, icon }) {
  return (
    <View style={styles.container}>
      <Ionicons name={icon} size={64} color={COLORS.primary} />
      <Text style={styles.title}>{name}</Text>
      <Text style={styles.message}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.white,
    padding: 24,
  },
  title: { fontSize: 26, fontWeight: 'bold', color: COLORS.text, marginTop: 16 },
  message: { fontSize: 15, color: COLORS.muted, marginTop: 8, textAlign: 'center' },
});