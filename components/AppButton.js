import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { COLORS } from '../constants/colors';

// variant: 'filled' | 'outline' | 'facebook'
export default function AppButton({ title, onPress, variant = 'filled' }) {
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
      style={[
        styles.button,
        variant === 'filled' && styles.filled,
        variant === 'outline' && styles.outline,
        variant === 'facebook' && styles.facebook,
      ]}
    >
      <Text style={[styles.text, variant === 'outline' && styles.textOutline]}>
        {title}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    height: 46,
    borderRadius: 23,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 8,
    width: '100%',
  },
  filled: { backgroundColor: COLORS.primary },
  outline: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.primary,
  },
  facebook: { backgroundColor: COLORS.facebook },
  text: { color: COLORS.white, fontSize: 15, fontWeight: '600' },
  textOutline: { color: COLORS.primary },
});