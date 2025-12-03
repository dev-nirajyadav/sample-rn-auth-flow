import React, { useState, useContext } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { AuthContext } from '../context/AuthContext';
import { mockSendOtp, mockGoogleSignIn } from '../services/mockApi';
import { isEmail, isPhone } from '../utils/Validation';
import { LoginScreenNavigationProp } from '../navigation/NavigationTypes';

const LoginScreen = () => {
  const navigation = useNavigation<LoginScreenNavigationProp>();
  const { login } = useContext(AuthContext);

  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const handleOtpLogin = async () => {
    if (!isEmail(input) && !isPhone(input)) {
      Alert.alert('Invalid input', 'Enter a valid email or 10-digit phone number.');
      return;
    }

    try {
      setLoading(true);
      await mockSendOtp(input);
      navigation.navigate('OtpInput', { phoneOrEmail: input });
    } catch (err) {
      Alert.alert('Error', 'Failed to send OTP');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    try {
      setLoading(true);
      const user = await mockGoogleSignIn();
      login(user);
    } catch (err) {
      Alert.alert('Login failed', 'Google sign-in cancelled or failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome</Text>

      <TextInput
        style={styles.input}
        placeholder="Email or Phone"
        value={input}
        onChangeText={setInput}
        keyboardType="email-address"
        autoCapitalize="none"
        accessibilityLabel="Email or Phone Input"
      />

      <TouchableOpacity
        style={[styles.button, loading && { opacity: 0.6 }]}
        onPress={handleOtpLogin}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.buttonText}>Login with Email/Phone & OTP</Text>
        )}
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.googleButton, loading && { opacity: 0.6 }]}
        onPress={handleGoogleLogin}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#000" />
        ) : (
          <Text style={styles.googleText}>Continue with Google</Text>
        )}
      </TouchableOpacity>
    </View>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 28,
    fontWeight: '600',
    marginBottom: 40,
  },
  input: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
    padding: 12,
    fontSize: 16,
    marginBottom: 20,
  },
  button: {
    backgroundColor: '#007BFF',
    width: '100%',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '500' },
  googleButton: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ccc',
    marginTop: 15,
    width: '100%',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  googleText: { color: '#000', fontSize: 16, fontWeight: '500' },
});
