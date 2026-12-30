import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AppButton from '../components/AppButton';
import { COLORS } from '../constants/colors';

export default function WelcomeScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.safe}>
      {/* decorative shapes */}
      <View style={styles.circleTop} />
      <View style={styles.circleBottom} />

      <View style={styles.content}>
        <Text style={styles.title}>Say hello to your new app</Text>

        <View style={styles.buttons}>
          <AppButton title="Log In" onPress={() => navigation.navigate('SignIn')} />
          <AppButton
            title="Sign Up"
            variant="outline"
            onPress={() => navigation.navigate('SignUp')}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.white, overflow: 'hidden' },
  circleTop: {
    position: 'absolute',
    top: -60,
    left: -60,
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: COLORS.primaryLight,
  },
  circleBottom: {
    position: 'absolute',
    bottom: -120,
    right: -80,
    width: 320,
    height: 320,
    borderRadius: 160,
    backgroundColor: COLORS.primary,
  },
  content: { flex: 1, justifyContent: 'center', paddingHorizontal: 40 },
  title: {
    fontSize: 26,
    fontWeight: '600',
    color: COLORS.primary,
    textAlign: 'center',
    marginBottom: 32,
  },
  buttons: { alignItems: 'center' },
});