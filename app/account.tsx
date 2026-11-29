import React, { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Redirect } from 'expo-router';
import { useAuth } from '../src/context/AuthContext';
import { signOutUser } from '../src/lib/auth';
import { decodeTokenPayload } from '../src/lib/jwt';

export default function AccountScreen() {
  const { user, status } = useAuth();
  const [expiresInMin, setExpiresInMin] = useState<number | null>(null);

  useEffect(() => {
    let active = true;
    if (user) {
      user.getIdToken().then((token) => {
        if (!active) return;
        const payload = decodeTokenPayload(token);
        setExpiresInMin(Math.round((payload.exp * 1000 - Date.now()) / 60000));
      });
    } else {
      setExpiresInMin(null);
    }
    return () => {
      active = false;
    };
  }, [user]);

  if (status === 'loading') {
    return (
      <View style={styles.container}>
        <Text style={styles.statusText}>Checking sign-in</Text>
      </View>
    );
  }

  if (!user) {
    return <Redirect href="/login" />;
  }

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.emailText}>Signed in as {user.email}</Text>
        {expiresInMin !== null && (
          <Text style={styles.tokenText}>
            Token expires in {expiresInMin} min
          </Text>
        )}

        <Pressable
          onPress={() => signOutUser()}
          style={({ pressed }) => [
            styles.button,
            pressed && styles.buttonPressed,
          ]}
        >
          <Text style={styles.buttonText}>Sign out</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  card: {
    backgroundColor: '#ffffff',
    padding: 28,
    borderRadius: 16,
    alignItems: 'center',
    width: '100%',
    maxWidth: 380,
    shadowColor: '#7c3aed',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
    gap: 12,
  },
  statusText: {
    fontSize: 16,
    color: '#6b7280',
  },
  emailText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
    textAlign: 'center',
  },
  tokenText: {
    fontSize: 15,
    color: '#6b7280',
    marginBottom: 8,
  },
  button: {
    backgroundColor: '#7c3aed',
    paddingVertical: 12,
    paddingHorizontal: 36,
    borderRadius: 999,
    minHeight: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonPressed: {
    backgroundColor: '#6d28d9',
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});