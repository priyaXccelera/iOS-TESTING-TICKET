import React, { useMemo, useState } from 'react';
import { FlatList, Platform, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { HeaderBar } from '../components/HeaderBar';
import { colors } from '../theme/colors';
import { s } from '../theme/spacing';
import { categories as mockCategories, tickets as mockTickets } from '../data/mockData';
import { Category } from '../types';

export default function CategoriesScreen() {
  const [items, setItems] = useState<Category[]>(mockCategories);
  const [newName, setNewName] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingName, setEditingName] = useState('');
  const [error, setError] = useState('');

  const ticketCounts = useMemo(() => {
    return mockTickets.reduce<Record<string, number>>((acc, ticket) => {
      acc[ticket.categoryId] = (acc[ticket.categoryId] || 0) + 1;
      return acc;
    }, {});
  }, []);

  const handleCreate = () => {
    const trimmed = newName.trim();
    if (!trimmed) return;
    const exists = items.some((cat) => cat.name.toLowerCase() === trimmed.toLowerCase());
    if (exists) {
      setError('Category name already exists.');
      return;
    }
    setItems((prev) => [...prev, { id: `cat-${Date.now()}`, name: trimmed }]);
    setNewName('');
    setError('');
  };

  const handleRename = (id: string) => {
    const trimmed = editingName.trim();
    if (!trimmed) return;
    const exists = items.some((cat) => cat.id !== id && cat.name.toLowerCase() === trimmed.toLowerCase());
    if (exists) {
      setError('Category name already exists.');
      return;
    }
    setItems((prev) => prev.map((cat) => (cat.id === id ? { ...cat, name: trimmed } : cat)));
    setEditingId(null);
    setEditingName('');
    setError('');
  };

  const handleDelete = (id: string) => {
    setItems((prev) => prev.filter((cat) => cat.id !== id));
    if (editingId === id) {
      setEditingId(null);
      setEditingName('');
    }
  };

  const handleCancel = () => {
    setEditingId(null);
    setEditingName('');
    setError('');
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar style="dark" />
      <View style={styles.container}>
        <HeaderBar title="Categories" subtitle="Organize ticket routing" />
        <FlatList
          data={items}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.row}>
              <View style={styles.rowInfo}>
                {editingId === item.id ? (
                  <TextInput
                    value={editingName}
                    onChangeText={(value) => {
                      setEditingName(value);
                      if (error) setError('');
                    }}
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
                <Text style={styles.rowMeta}>{ticketCounts[item.id] || 0} tickets</Text>
              </View>
              <View style={styles.rowActions}>
                {editingId === item.id ? (
                  <>
                    <Pressable
                      onPress={() => handleRename(item.id)}
                      android_ripple={{ color: 'rgba(0,0,0,0.08)' }}
                      style={({ pressed }) => [styles.linkBtn, pressed && Platform.OS === 'ios' && { opacity: 0.7 }]}
                    >
                      <Text style={styles.linkText}>Save</Text>
                    </Pressable>
                    <Pressable
                      onPress={handleCancel}
                      android_ripple={{ color: 'rgba(0,0,0,0.08)' }}
                      style={({ pressed }) => [styles.linkBtn, pressed && Platform.OS === 'ios' && { opacity: 0.7 }]}
                    >
                      <Text style={styles.cancelText}>Cancel</Text>
                    </Pressable>
                  </>
                ) : (
                  <>
                    <Pressable
                      onPress={() => {
                        setEditingId(item.id);
                        setEditingName(item.name);
                        setError('');
                      }}
                      android_ripple={{ color: 'rgba(0,0,0,0.08)' }}
                      style={({ pressed }) => [styles.linkBtn, pressed && Platform.OS === 'ios' && { opacity: 0.7 }]}
                    >
                      <Text style={styles.linkText}>Rename</Text>
                    </Pressable>
                    <Pressable
                      onPress={() => handleDelete(item.id)}
                      android_ripple={{ color: 'rgba(0,0,0,0.08)' }}
                      style={({ pressed }) => [styles.linkBtn, pressed && Platform.OS === 'ios' && { opacity: 0.7 }]}
                    >
                      <Text style={styles.deleteText}>Delete</Text>
                    </Pressable>
                  </>
                )}
              </View>
            </View>
          )}
          ListHeaderComponent={
            <View style={styles.card}>
              <Text style={styles.label}>New category</Text>
              <TextInput
                value={newName}
                onChangeText={(value) => {
                  setNewName(value);
                  if (error) setError('');
                }}
                placeholder="Category name"
                placeholderTextColor={colors.textDisabled}
                autoCapitalize="words"
                autoCorrect={false}
                returnKeyType="done"
                underlineColorAndroid="transparent"
                selectionColor={colors.primary}
                style={styles.input}
              />
              {error ? <Text style={styles.errorText}>{error}</Text> : null}
              <Pressable
                onPress={handleCreate}
                android_ripple={{ color: 'rgba(0,0,0,0.12)' }}
                style={({ pressed }) => [styles.primaryBtn, pressed && Platform.OS === 'ios' && { opacity: 0.7 }]}
              >
                <Text style={styles.primaryBtnText}>Add category</Text>
              </Pressable>
            </View>
          }
          ItemSeparatorComponent={() => <View style={styles.separator} />}
          showsVerticalScrollIndicator={false}
          removeClippedSubviews={Platform.OS === 'android'}
          initialNumToRender={10}
          maxToRenderPerBatch={10}
          windowSize={5}
          style={styles.list}
          contentContainerStyle={styles.content}
        />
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
  list: {
    flex: 1,
  },
  separator: {
    height: s(2),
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
  rowText: {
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
  rowInput: {
    marginBottom: s(1),
  },
  rowActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  linkBtn: {
    marginLeft: s(2),
  },
  linkText: {
    fontSize: 12,
    fontWeight: '600',
    lineHeight: 16.8,
    letterSpacing: 0.2,
    color: colors.primary,
    fontFamily: 'Inter-SemiBold',
  },
  cancelText: {
    fontSize: 12,
    fontWeight: '600',
    lineHeight: 16.8,
    letterSpacing: 0.2,
    color: colors.textSecondary,
    fontFamily: 'Inter-SemiBold',
  },
  errorText: {
    marginBottom: s(2),
    fontSize: 12,
    fontWeight: '500',
    lineHeight: 16.8,
    letterSpacing: 0.2,
    color: colors.error,
    fontFamily: 'Inter-Medium',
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
