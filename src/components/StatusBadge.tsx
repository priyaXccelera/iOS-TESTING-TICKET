import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors } from '../theme/colors';
import { s } from '../theme/spacing';
import { TicketStatus } from '../types';

interface StatusBadgeProps {
  status: TicketStatus;
}

const statusColors: Record<TicketStatus, string> = {
  New: colors.info,
  Open: colors.primary,
  Pending: colors.warning,
  Resolved: colors.success,
  Closed: colors.textSecondary,
  Reopened: colors.error,
};

export function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <View style={[styles.container, { backgroundColor: statusColors[status] }]}> 
      <Text style={styles.label}>{status}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignSelf: 'flex-start',
    paddingHorizontal: s(2),
    paddingVertical: s(1),
    borderRadius: s(4),
  },
  label: {
    fontSize: 11,
    fontWeight: '600',
    lineHeight: 13.2,
    letterSpacing: 1.2,
    color: colors.textInverse,
    fontFamily: 'Inter-SemiBold',
    textTransform: 'uppercase',
  },
});
