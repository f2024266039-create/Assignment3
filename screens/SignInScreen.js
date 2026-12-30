import React, { useState } from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
import InputField from '../components/InputField';
import AppButton from '../components/AppButton';
import { COLORS } from '../constants/colors';

export default function SignInScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    if (!email.trim() || !password.trim()) {
      Alert.alert('Error', 'Please enter email/phone and password');
      return;
    }
    navigation.replace('MainTabs');
  };

  return (
    <View style={styles.container}>
      <InputField
        placeholder="E-mail or phone number"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
      />
      <InputField
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      <View style={styles.spacer} />
      <AppButton title="Log In" onPress={handleLogin} />

      <Text style={styles.or}>OR</Text>

      <AppButton title="Login with Facebook" variant="facebook" onPress={() => {}} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
    paddingHorizontal: 32,
    paddingTop: 40,
    alignItems: 'center',
  },
  spacer: { height: 12 },
  or: { fontSize: 12, color: COLORS.text, marginVertical: 8 },
});