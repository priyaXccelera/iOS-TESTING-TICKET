import React, { useState } from 'react';
import { Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { HeaderBar } from '../components/HeaderBar';
import { colors } from '../theme/colors';
import { s } from '../theme/spacing';
import { categories as mockCategories } from '../data/mockData';
import { Category } from '../types';

export default function CategoriesScreen() {
  const [items, setItems] = useState<Category[]>(mockCategories);
  const [newName, setNewName] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingName, setEditingName] = useState('');

  const handleCreate = () => {
    const trimmed = newName.trim();
    if (!trimmed) return;
    setItems((prev) => [...prev, { id: `cat-${Date.now()}`, name: trimmed }]);
    setNewName('');
  };

  const handleRename = (id: string) => {
    const trimmed = editingName.trim();
    if (!trimmed) return;
    setItems((prev) => prev.map((cat) => (cat.id === id ? { ...cat, name: trimmed } : cat)));
    setEditingId(null);
    setEditingName('');
  };

  const handleDelete = (id: string) => {
    setItems((prev) => prev.filter((cat) => cat.id !== id));
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar style="dark" />
      <View style={styles.container}>
        <HeaderBar title="Categories" subtitle="Organize ticket routing" />
        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <View style={styles.card}>
            <Text style={styles.label}>New category</Text>
            <TextInput
              value={newName}
              onChangeText={setNewName}
              placeholder="Category name"
              placeholderTextColor={colors.textDisabled}
              autoCapitalize="words"
              autoCorrect={false}
              returnKeyType="done"
              underlineColorAndroid="transparent"
              selectionColor={colors.primary}
              style={styles.input}
            />
            <Pressable
              onPress={handleCreate}
              android_ripple={{ color: 'rgba(0,0,0,0.12)' }}
              style={({ pressed }) => [styles.primaryBtn, pressed && Platform.OS === 'ios' && { opacity: 0.7 }]}
            >
              <Text style={styles.primaryBtnText}>Add category</Text>
            </Pressable>
          </View>

          {items.map((item) => (
            <View key={item.id} style={styles.row}>
              {editingId === item.id ? (
                <TextInput
                  value={editingName}
                  onChangeText={setEditingName}
                  placeholder="Rename"
                  placeholderTextColor={colors.textDisabled}
                  autoCapitalize="words"
                  autoCorrect={false}
                  returnKeyType="done"
                  underlineColorAndroid="transparent"
                  selectionColor={colors.primary}
                  style={[styles.input, styles.rowInput]}
                />
              ) : (
                <Text style={styles.rowText}>{item.name}</Text>
              )}
              <View style={styles.rowActions}>
                {editingId === item.id ? (
                  <Pressable
                    onPress={() => handleRename(item.id)}
                    android_ripple={{ color: 'rgba(0,0,0,0.08)' }}
                    style={({ pressed }) => [styles.linkBtn, pressed && Platform.OS === 'ios' && { opacity: 0.7 }]}
                  >
                    <Text style={styles.linkText}>Save</Text>
                  </Pressable>
                ) : (
                  <Pressable
                    onPress={() => {
                      setEditingId(item.id);
                      setEditingName(item.name);
                    }}
                    android_ripple={{ color: 'rgba(0,0,0,0.08)' }}
                    style={({ pressed }) => [styles.linkBtn, pressed && Platform.OS === 'ios' && { opacity: 0.7 }]}
                  >
                    <Text style={styles.linkText}>Rename</Text>
                  </Pressable>
                )}
                <Pressable
                  onPress={() => handleDelete(item.id)}
                  android_ripple={{ color: 'rgba(0,0,0,0.08)' }}
                  style={({ pressed }) => [styles.linkBtn, pressed && Platform.OS === 'ios' && { opacity: 0.7 }]}
                >
                  <Text style={styles.deleteText}>Delete</Text>
                </Pressable>
              </View>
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
  },
  rowText: {
    fontSize: 14,
    fontWeight: '600',
    lineHeight: 19.6,
    letterSpacing: 0.2,
    color: colors.textPrimary,
    fontFamily: 'Inter-SemiBold',
  },
  rowInput: {
    marginBottom: s(2),
  },
  rowActions: {
    flexDirection: 'row',
    marginTop: s(2),
  },
  linkBtn: {
    marginRight: s(3),
  },
  linkText: {
    fontSize: 12,
    fontWeight: '600',
    lineHeight: 16.8,
    letterSpacing: 0.2,
    color: colors.primary,
    fontFamily: 'Inter-SemiBold',
  },
  deleteText: {
    fontSize: 12,
    fontWeight: '600',
    lineHeight: 16.8,
    letterSpacing: 0.2,
    color: colors.error,
    fontFamily: 'Inter-SemiBold',
  },
});
