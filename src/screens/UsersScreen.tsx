import React, { useState } from 'react';
import { Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { HeaderBar } from '../components/HeaderBar';
import { FilterChip } from '../components/FilterChip';
import { colors } from '../theme/colors';
import { s } from '../theme/spacing';
import { users as mockUsers } from '../data/mockData';
import { User } from '../types';

export default function UsersScreen() {
  const [items, setItems] = useState<User[]>(mockUsers);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState<'Agent' | 'Admin'>('Agent');

  const handleCreate = () => {
    if (!name.trim() || !email.trim()) return;
    const newUser: User = {
      id: `user-${Date.now()}`,
      name: name.trim(),
      email: email.trim(),
      role,
      active: true,
    };
    setItems((prev) => [newUser, ...prev]);
    setName('');
    setEmail('');
  };

  const handleDeactivate = (id: string) => {
    setItems((prev) => prev.map((user) => (user.id === id ? { ...user, active: false } : user)));
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar style="dark" />
      <View style={styles.container}>
        <HeaderBar title="Users" subtitle="Manage agent access" />
        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <View style={styles.card}>
            <Text style={styles.label}>Create agent</Text>
            <TextInput
              value={name}
              onChangeText={setName}
              placeholder="Full name"
              placeholderTextColor={colors.textDisabled}
              autoCapitalize="words"
              autoCorrect={false}
              returnKeyType="next"
              underlineColorAndroid="transparent"
              selectionColor={colors.primary}
              style={styles.input}
            />
            <TextInput
              value={email}
              onChangeText={setEmail}
              placeholder="Email address"
              placeholderTextColor={colors.textDisabled}
              autoCapitalize="none"
              autoCorrect={false}
              returnKeyType="done"
              underlineColorAndroid="transparent"
              selectionColor={colors.primary}
              style={styles.input}
            />
            <View style={styles.roleRow}>
              <FilterChip label="Agent" selected={role === 'Agent'} onPress={() => setRole('Agent')} />
              <FilterChip label="Admin" selected={role === 'Admin'} onPress={() => setRole('Admin')} />
            </View>
            <Pressable
              onPress={handleCreate}
              android_ripple={{ color: 'rgba(0,0,0,0.12)' }}
              style={({ pressed }) => [styles.primaryBtn, pressed && Platform.OS === 'ios' && { opacity: 0.7 }]}
            >
              <Text style={styles.primaryBtnText}>Create user</Text>
            </Pressable>
          </View>

          {items.map((item) => (
            <View key={item.id} style={styles.row}>
              <View style={styles.rowInfo}>
                <Text style={styles.rowName}>{item.name}</Text>
                <Text style={styles.rowMeta}>{item.email} • {item.role}</Text>
                <Text style={item.active ? styles.activeText : styles.inactiveText}>
                  {item.active ? 'Active' : 'Deactivated'}
                </Text>
              </View>
              {item.active ? (
                <Pressable
                  onPress={() => handleDeactivate(item.id)}
                  android_ripple={{ color: 'rgba(0,0,0,0.08)' }}
                  style={({ pressed }) => [styles.deactivateBtn, pressed && Platform.OS === 'ios' && { opacity: 0.7 }]}
                >
                  <Text style={styles.deactivateText}>Deactivate</Text>
                </Pressable>
              ) : null}
            </View>
          ))}
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background,
    ...(Platform.OS === 'web' ? { overflow: 'hidden' as any, maxHeight: '100vh' as any } : {}),
  },
  container: {
    flex: 1,
  },
  content: {
    paddingBottom: s(6),
  },
  card: {
    backgroundColor: colors.surface,
    marginHorizontal: s(4),
    marginBottom: s(4),
    borderRadius: s(3),
    padding: s(3),
    borderWidth: 1,
    borderColor: colors.border,
  },
  label: {
    fontSize: 12,
    fontWeight: '600',
    lineHeight: 16.8,
    letterSpacing: 1.2,
    color: colors.textSecondary,
    fontFamily: 'Inter-SemiBold',
    textTransform: 'uppercase',
    marginBottom: s(1),
  },
  input: {
    backgroundColor: colors.surface,
    borderRadius: s(2),
    paddingHorizontal: s(3),
    paddingVertical: s(2),
    marginBottom: s(3),
    borderWidth: 1,
    borderColor: colors.border,
    fontSize: 14,
    fontWeight: '500',
    lineHeight: 19.6,
    letterSpacing: 0.2,
    color: colors.textPrimary,
    fontFamily: 'Inter-Medium',
  },
  roleRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: s(2),
  },
  primaryBtn: {
    backgroundColor: colors.primary,
    paddingVertical: s(2),
    borderRadius: s(2),
    alignItems: 'center',
  },
  primaryBtnText: {
    fontSize: 13,
    fontWeight: '600',
    lineHeight: 18.2,
    letterSpacing: 0.2,
    color: colors.textInverse,
    fontFamily: 'Inter-SemiBold',
  },
  row: {
    marginHorizontal: s(4),
    marginBottom: s(3),
    padding: s(3),
    borderRadius: s(3),
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  rowInfo: {
    flex: 1,
    paddingRight: s(2),
  },
  rowName: {
    fontSize: 14,
    fontWeight: '600',
    lineHeight: 19.6,
    letterSpacing: 0.2,
    color: colors.textPrimary,
    fontFamily: 'Inter-SemiBold',
  },
  rowMeta: {
    marginTop: s(1),
    fontSize: 12,
    fontWeight: '500',
    lineHeight: 16.8,
    letterSpacing: 0.2,
    color: colors.textSecondary,
    fontFamily: 'Inter-Medium',
  },
  activeText: {
    marginTop: s(1),
    fontSize: 11,
    fontWeight: '600',
    lineHeight: 15.4,
    letterSpacing: 1.2,
    color: colors.success,
    fontFamily: 'Inter-SemiBold',
    textTransform: 'uppercase',
  },
  inactiveText: {
    marginTop: s(1),
    fontSize: 11,
    fontWeight: '600',
    lineHeight: 15.4,
    letterSpacing: 1.2,
    color: colors.textDisabled,
    fontFamily: 'Inter-SemiBold',
    textTransform: 'uppercase',
  },
  deactivateBtn: {
    paddingHorizontal: s(2),
    paddingVertical: s(1),
    borderRadius: s(2),
    backgroundColor: colors.primaryLight,
  },
  deactivateText: {
    fontSize: 11,
    fontWeight: '600',
    lineHeight: 15.4,
    letterSpacing: 0.2,
    color: colors.primary,
    fontFamily: 'Inter-SemiBold',
  },
});
