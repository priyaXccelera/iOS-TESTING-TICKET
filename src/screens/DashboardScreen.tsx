import React, { useMemo } from 'react';
import { Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { HeaderBar } from '../components/HeaderBar';
import { SectionCard } from '../components/SectionCard';
import { StatCard } from '../components/StatCard';
import { colors } from '../theme/colors';
import { s } from '../theme/spacing';
import { categories, resolutionStats, tickets } from '../data/mockData';

export default function DashboardScreen() {
  const statusCounts = useMemo(() => {
    return tickets.reduce<Record<string, number>>((acc, ticket) => {
      acc[ticket.status] = (acc[ticket.status] || 0) + 1;
      return acc;
    }, {});
  }, []);

  const priorityCounts = useMemo(() => {
    return tickets.reduce<Record<string, number>>((acc, ticket) => {
      acc[ticket.priority] = (acc[ticket.priority] || 0) + 1;
      return acc;
    }, {});
  }, []);

  const categoryCounts = useMemo(() => {
    return categories.map((category) => ({
      name: category.name,
      count: tickets.filter((ticket) => ticket.categoryId === category.id).length,
    }));
  }, []);

  const maxHours = Math.max(...resolutionStats.map((stat) => stat.avgHours));

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar style="dark" />
      <View style={styles.container}>
        <HeaderBar title="Dashboard" subtitle="Overview of support performance" />
        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <View style={styles.statRow}>
            <StatCard label="Open tickets" value={`${statusCounts.Open || 0}`} accentColor={colors.primary} />
            <View style={styles.statSpacer} />
            <StatCard label="Pending" value={`${statusCounts.Pending || 0}`} accentColor={colors.warning} />
          </View>
          <View style={styles.statRow}>
            <StatCard label="Resolved" value={`${statusCounts.Resolved || 0}`} accentColor={colors.success} />
            <View style={styles.statSpacer} />
            <StatCard label="Reopened" value={`${statusCounts.Reopened || 0}`} accentColor={colors.error} />
          </View>

          <SectionCard title="Priority mix">
            {Object.keys(priorityCounts).map((priority) => (
              <View key={priority} style={styles.dataRow}>
                <Text style={styles.dataLabel}>{priority}</Text>
                <Text style={styles.dataValue}>{priorityCounts[priority]}</Text>
              </View>
            ))}
          </SectionCard>

          <SectionCard title="Tickets by category">
            {categoryCounts.map((item) => (
              <View key={item.name} style={styles.dataRow}>
                <Text style={styles.dataLabel}>{item.name}</Text>
                <Text style={styles.dataValue}>{item.count}</Text>
              </View>
            ))}
          </SectionCard>

          <SectionCard title="Avg resolution time (last 30 days)">
            <View style={styles.chartRow}>
              {resolutionStats.map((stat) => (
                <View key={stat.date} style={styles.chartItem}>
                  <View style={[styles.chartBar, { height: (stat.avgHours / maxHours) * s(20) }]} />
                  <Text style={styles.chartLabel}>{stat.avgHours}h</Text>
                </View>
              ))}
            </View>
          </SectionCard>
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
  statRow: {
    flexDirection: 'row',
    paddingHorizontal: s(4),
    marginBottom: s(3),
  },
  statSpacer: {
    width: s(3),
  },
  dataRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: s(2),
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },
  dataLabel: {
    fontSize: 13,
    fontWeight: '500',
    lineHeight: 18.2,
    letterSpacing: 0.2,
    color: colors.textSecondary,
    fontFamily: 'Inter-Medium',
  },
  dataValue: {
    fontSize: 14,
    fontWeight: '600',
    lineHeight: 19.6,
    letterSpacing: 0.2,
    color: colors.textPrimary,
    fontFamily: 'Inter-SemiBold',
  },
  chartRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    marginTop: s(2),
  },
  chartItem: {
    alignItems: 'center',
    flex: 1,
  },
  chartBar: {
    width: s(3),
    borderRadius: s(2),
    backgroundColor: colors.primary,
    marginBottom: s(1),
  },
  chartLabel: {
    fontSize: 10,
    fontWeight: '500',
    lineHeight: 14,
    letterSpacing: 0.2,
    color: colors.textSecondary,
    fontFamily: 'Inter-Medium',
  },
});
