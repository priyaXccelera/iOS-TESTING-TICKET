import React from 'react';
import { Ionicons } from '@expo/vector-icons';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { colors } from '../theme/colors';
import { s } from '../theme/spacing';
import { Ticket } from '../types';
import { StatusBadge } from './StatusBadge';

interface TicketCardProps {
  ticket: Ticket;
  categoryName: string;
  assignedLabel: string;
  onPress: () => void;
  secondaryLabel?: string;
  onSecondaryPress?: () => void;
}

export function TicketCard({
  ticket,
  categoryName,
  assignedLabel,
  onPress,
  secondaryLabel,
  onSecondaryPress,
}: TicketCardProps) {
  return (
    <View style={styles.card}>
      <Pressable
        onPress={onPress}
        android_ripple={{ color: 'rgba(0,0,0,0.08)' }}
        style={StyleSheet.absoluteFillObject}
      />
      <View pointerEvents="none" style={styles.content}>
        <View style={styles.headerRow}>
          <Text style={styles.title}>{ticket.title}</Text>
          <StatusBadge status={ticket.status} />
        </View>
        <Text style={styles.meta}>{categoryName} • {ticket.priority}</Text>
        <View style={styles.footerRow}>
          <View style={styles.assigneeRow}>
            <Ionicons name="person" size={14} color={colors.textSecondary} />
            <Text style={styles.assignee}>{assignedLabel}</Text>
          </View>
          <Text style={styles.dateLabel}>{ticket.updatedAt.slice(0, 10)}</Text>
        </View>
      </View>
      {secondaryLabel && onSecondaryPress ? (
        <Pressable
          onPress={onSecondaryPress}
          android_ripple={{ color: 'rgba(0,0,0,0.08)' }}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          style={({ pressed }) => [styles.secondaryBtn, pressed && Platform.OS === 'ios' && { opacity: 0.7 }]}
        >
          <Text style={styles.secondaryText}>{secondaryLabel}</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: s(3),
    padding: s(3),
    marginHorizontal: s(4),
    marginVertical: s(2),
    overflow: 'hidden',
    ...Platform.select({
      ios: {
        shadowColor: colors.shadowColor,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 6,
      },
      android: { elevation: 4 },
      default: {},
    }),
  },
  content: {
    flex: 1,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  title: {
    flex: 1,
    paddingRight: s(2),
    fontSize: 16,
    fontWeight: '700',
    lineHeight: 19.2,
    letterSpacing: -0.3,
    color: colors.textPrimary,
    fontFamily: 'Inter-Bold',
  },
  meta: {
    marginTop: s(2),
    fontSize: 12,
    fontWeight: '500',
    lineHeight: 16.8,
    letterSpacing: 0.2,
    color: colors.textSecondary,
    fontFamily: 'Inter-Medium',
  },
  footerRow: {
    marginTop: s(3),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  assigneeRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  assignee: {
    marginLeft: s(1),
    fontSize: 12,
    fontWeight: '500',
    lineHeight: 16.8,
    letterSpacing: 0.2,
    color: colors.textSecondary,
    fontFamily: 'Inter-Medium',
  },
  dateLabel: {
    fontSize: 11,
    fontWeight: '500',
    lineHeight: 15.4,
    letterSpacing: 0.2,
    color: colors.textSecondary,
    fontFamily: 'Inter-Medium',
  },
  secondaryBtn: {
    position: 'absolute',
    top: s(2),
    right: s(2),
    backgroundColor: colors.primaryLight,
    paddingHorizontal: s(2),
    paddingVertical: s(1),
    borderRadius: s(4),
  },
  secondaryText: {
    fontSize: 11,
    fontWeight: '600',
    lineHeight: 15.4,
    letterSpacing: 0.2,
    color: colors.primary,
    fontFamily: 'Inter-SemiBold',
  },
});
