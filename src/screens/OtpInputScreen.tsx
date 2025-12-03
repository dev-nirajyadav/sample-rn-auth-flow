import React, { useEffect, useState, useContext } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { useRoute } from '@react-navigation/native';
import { mockVerifyOtp, mockSendOtp } from '../services/mockApi';
import { AuthContext } from '../context/AuthContext';
import { OtpScreenRouteProp } from '../navigation/NavigationTypes';

const OtpInputScreen = () => {
  const route = useRoute<OtpScreenRouteProp>();
  const { login } = useContext(AuthContext);

  const { phoneOrEmail } = route.params;

  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const [timer, setTimer] = useState(60);

  useEffect(() => {
    if (timer === 0) return;
    const interval = setInterval(() => setTimer((t) => t - 1), 1000);
    return () => clearInterval(interval);
  }, [timer]);

  const handleVerifyOtp = async () => {
    if (otp.length !== 6) {
      Alert.alert('Invalid OTP', 'Please enter the 6-digit code.');
      return;
    }
    setLoading(true);
    try {
      const user = await mockVerifyOtp(phoneOrEmail, otp);
      await login(user);
    } catch (err: any) {
      Alert.alert('Error', err.message || 'Invalid or expired OTP.');
    } finally {
      setLoading(false);
    }
  };

  const handleResendOtp = async () => {
    setLoading(true);
    setTimer(60);
    try {
      await mockSendOtp(phoneOrEmail);
      Alert.alert('OTP Sent', `New OTP sent to ${phoneOrEmail}`);
    } catch {
      Alert.alert('Error', 'Failed to resend OTP.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Enter OTP</Text>
      <Text style={styles.subtitle}>
        We’ve sent a 6-digit code to {phoneOrEmail}
      </Text>

      <TextInput
        autoFocus
        style={styles.otpInput}
        placeholder="______"
        value={otp}
        onChangeText={setOtp}
        keyboardType="numeric"
        maxLength={6}
        textAlign="center"
        accessibilityLabel="OTP Input Field"
        textContentType="oneTimeCode"
      />

      <TouchableOpacity
        style={[styles.button, loading && { opacity: 0.6 }]}
        onPress={handleVerifyOtp}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.buttonText}>Verify OTP</Text>
        )}
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.resendBtn}
        onPress={handleResendOtp}
        disabled={timer > 0 || loading}
      >
        <Text style={styles.resendText}>
          {timer > 0 ? `Resend OTP in ${timer}s` : 'Resend OTP'}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default OtpInputScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: '600',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 30,
    textAlign: 'center',
  },
  otpInput: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
    width: 180,
    fontSize: 24,
    padding: 10,
    letterSpacing: 12,
    marginBottom: 25,
  },
  button: {
    backgroundColor: '#007BFF',
    width: '100%',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '500' },
  resendBtn: { marginTop: 15 },
  resendText: { color: '#007BFF', fontSize: 15 },
});
