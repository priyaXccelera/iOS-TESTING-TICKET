import React, { useMemo, useState } from 'react';
import { Platform, Pressable, FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { HeaderBar } from '../components/HeaderBar';
import { FilterChip } from '../components/FilterChip';
import { TicketCard } from '../components/TicketCard';
import { colors } from '../theme/colors';
import { s } from '../theme/spacing';
import { RootStackParamList } from '../navigation';
import { categories, tickets, users } from '../data/mockData';
import { TicketStatus } from '../types';

const statusFilters: Array<TicketStatus | 'All'> = ['All', 'New', 'Open', 'Pending', 'Resolved', 'Closed', 'Reopened'];

export default function MyTicketsScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [filterStatus, setFilterStatus] = useState<TicketStatus | 'All'>('All');
  const [sortOrder, setSortOrder] = useState<'newest' | 'oldest'>('newest');
  const [pageSize, setPageSize] = useState(6);
  const [ticketItems] = useState(tickets);
  const customerId = 'user-1';

  const categoryMap = useMemo(() => new Map(categories.map((c) => [c.id, c.name])), []);
  const userMap = useMemo(() => new Map(users.map((u) => [u.id, u.name])), []);

  const filtered = useMemo(() => {
    const byCustomer = ticketItems.filter((ticket) => ticket.customerId === customerId);
    const byStatus = filterStatus === 'All' ? byCustomer : byCustomer.filter((ticket) => ticket.status === filterStatus);
    const sorted = [...byStatus].sort((a, b) => {
      const aTime = new Date(a.updatedAt).getTime();
      const bTime = new Date(b.updatedAt).getTime();
      return sortOrder === 'newest' ? bTime - aTime : aTime - bTime;
    });
    return sorted.slice(0, pageSize);
  }, [ticketItems, filterStatus, sortOrder, pageSize]);

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar style="dark" />
      <View style={styles.container}>
        <HeaderBar
          title="My Tickets"
          subtitle="Track your support requests"
          actionLabel="New"
          onActionPress={() => navigation.navigate('CustomerTabs', { screen: 'CreateTicket' } as never)}
        />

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
          <View style={styles.sortRow}>
            <Text style={styles.sectionLabel}>Sort by</Text>
            <View style={styles.chipRow}>
              <FilterChip
                label="Newest"
                selected={sortOrder === 'newest'}
                onPress={() => setSortOrder('newest')}
              />
              <FilterChip
                label="Oldest"
                selected={sortOrder === 'oldest'}
                onPress={() => setSortOrder('oldest')}
              />
            </View>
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
              onPress={() => navigation.navigate('TicketDetail', { id: item.id, role: 'Customer' })}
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

        {filtered.length < tickets.filter((ticket) => ticket.customerId === customerId).length ? (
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
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  sortRow: {
    marginTop: s(2),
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
