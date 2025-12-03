import React, { useContext } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { AuthContext } from '../context/AuthContext';

const HomeScreen = () => {
  const { user, logout } = useContext(AuthContext);

  const handleLogout = async () => {
    Alert.alert('Logout', 'Are you sure you want to log out?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Logout',
        style: 'destructive',
        onPress: async () => {
          await logout();
        },
      },
    ]);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome Back!</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Name:</Text>
        <Text style={styles.value}>{'Test User'}</Text>

        <Text style={styles.label}>Email/Phone:</Text>
        <Text style={styles.value}>{user?.email}</Text>

        <Text style={styles.label}>Login by:</Text>
        <Text
          style={[styles.value, styles.loginBy]}
          numberOfLines={1}
        >
          {user?.isGmailLogin ? 'Google Sign-In' : 'OTP Verification'}
        </Text>
      </View>

      <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
};

export default HomeScreen;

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
    marginBottom: 30,
  },
  card: {
    width: '100%',
    backgroundColor: '#F5F9FF',
    padding: 20,
    borderRadius: 12,
    marginBottom: 30,
    elevation: 2,
  },
  label: {
    color: '#333',
    fontWeight: '600',
    marginTop: 10,
  },
  value: {
    color: '#555',
    fontSize: 16,
    marginTop: 4,
  },
  logoutBtn: {
    backgroundColor: '#FF4C4C',
    padding: 14,
    width: '100%',
    borderRadius: 10,
    alignItems: 'center',
  },
  logoutText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  loginBy: { fontSize: 12, color: '#666' }
});
