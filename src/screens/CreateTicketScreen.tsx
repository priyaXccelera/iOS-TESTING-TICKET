import React, { useMemo, useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { HeaderBar } from '../components/HeaderBar';
import { FilterChip } from '../components/FilterChip';
import { SectionCard } from '../components/SectionCard';
import { colors } from '../theme/colors';
import { s } from '../theme/spacing';
import { RootStackParamList } from '../navigation';
import { categories, tickets } from '../data/mockData';
import { Ticket, TicketPriority } from '../types';

const priorities: TicketPriority[] = ['Low', 'Medium', 'High', 'Urgent'];

export default function CreateTicketScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [categoryId, setCategoryId] = useState(categories[0]?.id ?? '');
  const [priority, setPriority] = useState<TicketPriority>('Medium');
  const [createdTickets, setCreatedTickets] = useState<Ticket[]>(tickets.filter((ticket) => ticket.customerId === 'user-1'));

  const categoryMap = useMemo(() => new Map(categories.map((c) => [c.id, c.name])), []);

  const handleCreate = () => {
    const now = new Date().toISOString();
    const newTicket: Ticket = {
      id: `tkt-${Math.floor(Math.random() * 9000 + 1000)}`,
      title: title || 'New ticket',
      description: description || 'Description pending',
      status: 'New',
      priority,
      categoryId,
      createdAt: now,
      updatedAt: now,
      customerId: 'user-1',
      assignedAgentId: null,
      attachments: [],
    };
    setCreatedTickets((prev) => [newTicket, ...prev]);
    setTitle('');
    setDescription('');
    navigation.navigate('CustomerTabs', { screen: 'MyTickets' } as never);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar style="dark" />
      <KeyboardAvoidingView
        style={styles.keyboard}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
      >
        <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
          <HeaderBar title="Create Ticket" subtitle="Describe the issue for our support team" />

          <SectionCard title="Details">
            <Text style={styles.label}>Title</Text>
            <TextInput
              value={title}
              onChangeText={setTitle}
              placeholder="Short summary"
              placeholderTextColor={colors.textDisabled}
              autoCapitalize="sentences"
              autoCorrect={false}
              returnKeyType="next"
              underlineColorAndroid="transparent"
              selectionColor={colors.primary}
              style={styles.input}
            />
            <Text style={styles.label}>Description</Text>
            <TextInput
              value={description}
              onChangeText={setDescription}
              placeholder="Provide more context"
              placeholderTextColor={colors.textDisabled}
              autoCapitalize="sentences"
              autoCorrect={false}
              returnKeyType="done"
              underlineColorAndroid="transparent"
              selectionColor={colors.primary}
              style={[styles.input, styles.multiline]}
              multiline
              numberOfLines={4}
            />
          </SectionCard>

          <SectionCard title="Category">
            <View style={styles.chipRow}>
              {categories.map((category) => (
                <FilterChip
                  key={category.id}
                  label={category.name}
                  selected={categoryId === category.id}
                  onPress={() => setCategoryId(category.id)}
                />
              ))}
            </View>
          </SectionCard>

          <SectionCard title="Priority">
            <View style={styles.chipRow}>
              {priorities.map((item) => (
                <FilterChip
                  key={item}
                  label={item}
                  selected={priority === item}
                  onPress={() => setPriority(item)}
                />
              ))}
            </View>
          </SectionCard>

          <Pressable
            onPress={handleCreate}
            android_ripple={{ color: 'rgba(0,0,0,0.12)' }}
            style={({ pressed }) => [styles.primaryBtn, pressed && Platform.OS === 'ios' && { opacity: 0.7 }]}
          >
            <Text style={styles.primaryBtnText}>Submit Ticket</Text>
          </Pressable>

          <SectionCard title="Recently Created">
            <FlatList
              data={createdTickets.slice(0, 4)}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => (
                <View style={styles.previewRow}>
                  <Text style={styles.previewTitle}>{item.title}</Text>
                  <Text style={styles.previewMeta}>{categoryMap.get(item.categoryId)} • {item.priority}</Text>
                </View>
              )}
              ItemSeparatorComponent={() => <View style={styles.previewSeparator} />}
              scrollEnabled={false}
              showsVerticalScrollIndicator={false}
              removeClippedSubviews={Platform.OS === 'android'}
              initialNumToRender={10}
              maxToRenderPerBatch={10}
              windowSize={5}
            />
          </SectionCard>

          <Pressable
            onPress={() => navigation.goBack()}
            android_ripple={{ color: 'rgba(0,0,0,0.08)' }}
            style={({ pressed }) => [styles.secondaryBtn, pressed && Platform.OS === 'ios' && { opacity: 0.7 }]}
          >
            <Text style={styles.secondaryBtnText}>Cancel</Text>
          </Pressable>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background,
    ...(Platform.OS === 'web' ? { overflow: 'hidden' as any, maxHeight: '100vh' as any } : {}),
  },
  keyboard: {
    flex: 1,
  },
  container: {
    paddingBottom: s(8),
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
  multiline: {
    minHeight: s(20),
    textAlignVertical: 'top',
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  primaryBtn: {
    marginHorizontal: s(4),
    marginTop: s(2),
    backgroundColor: colors.primary,
    paddingVertical: s(3),
    borderRadius: s(2),
    alignItems: 'center',
  },
  primaryBtnText: {
    fontSize: 15,
    fontWeight: '600',
    lineHeight: 21,
    letterSpacing: 0.2,
    color: colors.textInverse,
    fontFamily: 'Inter-SemiBold',
  },
  secondaryBtn: {
    marginHorizontal: s(4),
    marginTop: s(2),
    paddingVertical: s(2),
    borderRadius: s(2),
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    backgroundColor: colors.surface,
  },
  secondaryBtnText: {
    fontSize: 13,
    fontWeight: '600',
    lineHeight: 18.2,
    letterSpacing: 0.2,
    color: colors.textSecondary,
    fontFamily: 'Inter-SemiBold',
  },
  previewRow: {
    paddingVertical: s(2),
  },
  previewTitle: {
    fontSize: 14,
    fontWeight: '600',
    lineHeight: 19.6,
    letterSpacing: 0.2,
    color: colors.textPrimary,
    fontFamily: 'Inter-SemiBold',
  },
  previewMeta: {
    marginTop: s(1),
    fontSize: 12,
    fontWeight: '500',
    lineHeight: 16.8,
    letterSpacing: 0.2,
    color: colors.textSecondary,
    fontFamily: 'Inter-Medium',
  },
  previewSeparator: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: colors.border,
  },
});
