import React, { useMemo, useState } from 'react';
import { Platform, Pressable, FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { HeaderBar } from '../components/HeaderBar';
import { FilterChip } from '../components/FilterChip';
import { TicketCard } from '../components/TicketCard';
import { colors } from '../theme/colors';
import { s } from '../theme/spacing';
import { RootStackParamList } from '../navigation';
import { categories, tickets, users } from '../data/mockData';
import { TicketPriority, TicketStatus, UserRole } from '../types';

const statusFilters: Array<TicketStatus | 'All'> = ['All', 'New', 'Open', 'Pending', 'Resolved', 'Closed', 'Reopened'];
const priorityFilters: Array<TicketPriority | 'All'> = ['All', 'Low', 'Medium', 'High', 'Urgent'];

export default function QueueScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const route = useRoute();
  const { role } = (route.params ?? { role: 'Agent' }) as { role: UserRole };
  const [filterStatus, setFilterStatus] = useState<TicketStatus | 'All'>('All');
  const [filterPriority, setFilterPriority] = useState<TicketPriority | 'All'>('All');
  const [filterCategory, setFilterCategory] = useState<string>('All');
  const [pageSize, setPageSize] = useState(6);
  const [ticketItems, setTicketItems] = useState(tickets);
  const currentAgentId = role === 'Admin' ? 'user-4' : 'user-2';

  const categoryMap = useMemo(() => new Map(categories.map((c) => [c.id, c.name])), []);
  const userMap = useMemo(() => new Map(users.map((u) => [u.id, u.name])), []);

  const filtered = useMemo(() => {
    const byStatus = filterStatus === 'All' ? ticketItems : ticketItems.filter((ticket) => ticket.status === filterStatus);
    const byPriority = filterPriority === 'All' ? byStatus : byStatus.filter((ticket) => ticket.priority === filterPriority);
    const byCategory = filterCategory === 'All' ? byPriority : byPriority.filter((ticket) => ticket.categoryId === filterCategory);
    return byCategory.slice(0, pageSize);
  }, [ticketItems, filterStatus, filterPriority, filterCategory, pageSize]);

  const handleAssign = (ticketId: string) => {
    setTicketItems((prev) =>
      prev.map((ticket) =>
        ticket.id === ticketId ? { ...ticket, assignedAgentId: currentAgentId, updatedAt: new Date().toISOString() } : ticket
      )
    );
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar style="dark" />
      <View style={styles.container}>
        <HeaderBar title="Queue" subtitle={role === 'Admin' ? 'All tickets across the org' : 'Tickets waiting for action'} />

        <View style={styles.filterSection}>
          <Text style={styles.sectionLabel}>Status</Text>
          <View style={styles.chipRow}>
            {statusFilters.map((status) => (
              <FilterChip
                key={status}
                label={status}
                selected={filterStatus === status}
                onPress={() => setFilterStatus(status)}
              />
            ))}
          </View>

          <Text style={styles.sectionLabel}>Priority</Text>
          <View style={styles.chipRow}>
            {priorityFilters.map((priority) => (
              <FilterChip
                key={priority}
                label={priority}
                selected={filterPriority === priority}
                onPress={() => setFilterPriority(priority)}
              />
            ))}
          </View>

          <Text style={styles.sectionLabel}>Category</Text>
          <View style={styles.chipRow}>
            <FilterChip
              label="All"
              selected={filterCategory === 'All'}
              onPress={() => setFilterCategory('All')}
            />
            {categories.map((category) => (
              <FilterChip
                key={category.id}
                label={category.name}
                selected={filterCategory === category.id}
                onPress={() => setFilterCategory(category.id)}
              />
            ))}
          </View>
        </View>

        <FlatList
          data={filtered}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TicketCard
              ticket={item}
              categoryName={categoryMap.get(item.categoryId) || 'General'}
              assignedLabel={item.assignedAgentId ? userMap.get(item.assignedAgentId) || 'Agent' : 'Unassigned'}
              onPress={() => navigation.navigate('TicketDetail', { id: item.id, role })}
              secondaryLabel={!item.assignedAgentId ? 'Assign to me' : undefined}
              onSecondaryPress={!item.assignedAgentId ? () => handleAssign(item.id) : undefined}
            />
          )}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
          showsVerticalScrollIndicator={false}
          removeClippedSubviews={Platform.OS === 'android'}
          initialNumToRender={10}
          maxToRenderPerBatch={10}
          windowSize={5}
          style={styles.list}
          contentContainerStyle={styles.listContent}
        />

        {filtered.length < ticketItems.length ? (
          <Pressable
            onPress={() => setPageSize((size) => size + 4)}
            android_ripple={{ color: 'rgba(0,0,0,0.08)' }}
            style={({ pressed }) => [styles.loadMore, pressed && Platform.OS === 'ios' && { opacity: 0.7 }]}
          >
            <Text style={styles.loadMoreText}>Load more</Text>
          </Pressable>
        ) : null}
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
  filterSection: {
    paddingHorizontal: s(4),
    paddingBottom: s(2),
  },
  sectionLabel: {
    fontSize: 12,
    fontWeight: '600',
    lineHeight: 16.8,
    letterSpacing: 1.2,
    color: colors.textSecondary,
    fontFamily: 'Inter-SemiBold',
    textTransform: 'uppercase',
    marginBottom: s(2),
    marginTop: s(2),
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  list: {
    flex: 1,
  },
  listContent: {
    paddingBottom: s(6),
  },
  separator: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: colors.background,
  },
  loadMore: {
    marginHorizontal: s(4),
    marginBottom: s(4),
    paddingVertical: s(2),
    borderRadius: s(2),
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    backgroundColor: colors.surface,
  },
  loadMoreText: {
    fontSize: 13,
    fontWeight: '600',
    lineHeight: 18.2,
    letterSpacing: 0.2,
    color: colors.textSecondary,
    fontFamily: 'Inter-SemiBold',
  },
});
