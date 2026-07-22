import React, { useMemo, useState } from 'react';
import { FlatList, KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { useRoute } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { HeaderBar } from '../components/HeaderBar';
import { SectionCard } from '../components/SectionCard';
import { StatusBadge } from '../components/StatusBadge';
import { colors } from '../theme/colors';
import { s } from '../theme/spacing';
import { categories, comments as mockComments, tickets, users } from '../data/mockData';
import { Comment, Ticket, TicketStatus, UserRole } from '../types';

const statusTransitions: Record<TicketStatus, TicketStatus[]> = {
  New: ['Open'],
  Open: ['Pending', 'Resolved'],
  Pending: ['Open', 'Resolved'],
  Resolved: ['Closed', 'Reopened'],
  Closed: [],
  Reopened: ['Open'],
};

export default function TicketDetailScreen() {
  const route = useRoute();
  const { id, role } = (route.params ?? { id: '', role: 'Customer' }) as { id: string; role: UserRole };
  const [ticket, setTicket] = useState<Ticket | undefined>(() => tickets.find((t) => t.id === id));
  const [commentItems, setCommentItems] = useState<Comment[]>(() => mockComments.filter((c) => c.ticketId === id));
  const [message, setMessage] = useState('');
  const [attachmentLabel, setAttachmentLabel] = useState('');

  const categoryName = useMemo(() => categories.find((c) => c.id === ticket?.categoryId)?.name ?? 'General', [ticket]);
  const assignedAgent = useMemo(() => users.find((u) => u.id === ticket?.assignedAgentId)?.name ?? 'Unassigned', [ticket]);
  const authorMap = useMemo(() => new Map(users.map((u) => [u.id, u.name])), []);

  const availableStatuses = ticket ? statusTransitions[ticket.status] : [];
  const showCustomerActions = role === 'Customer' && ticket?.status === 'Resolved';

  const handleStatusChange = (status: TicketStatus) => {
    if (!ticket) return;
    setTicket({ ...ticket, status, updatedAt: new Date().toISOString() });
  };

  const handleAddComment = () => {
    if (!ticket) return;
    const newComment: Comment = {
      id: `cmt-${Math.floor(Math.random() * 9000 + 1000)}`,
      ticketId: ticket.id,
      authorId: role === 'Customer' ? 'user-1' : role === 'Admin' ? 'user-4' : 'user-2',
      message: message || 'Update sent to the team.',
      createdAt: new Date().toISOString(),
      attachments: attachmentLabel ? [{ id: `att-${Date.now()}`, fileName: attachmentLabel }] : [],
    };
    setCommentItems((prev) => [...prev, newComment]);
    setMessage('');
    setAttachmentLabel('');
  };

  if (!ticket) {
    return (
      <SafeAreaView style={styles.safe}>
        <StatusBar style="dark" />
        <View style={styles.emptyState}>
          <Text style={styles.emptyText}>Ticket not found.</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar style="dark" />
      <KeyboardAvoidingView
        style={styles.keyboard}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
      >
        <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
          <HeaderBar title="Ticket Detail" subtitle={ticket.id} />

          <SectionCard title="Overview">
            <Text style={styles.ticketTitle}>{ticket.title}</Text>
            <Text style={styles.ticketDescription}>{ticket.description}</Text>
            <View style={styles.metaRow}>
              <StatusBadge status={ticket.status} />
              <Text style={styles.metaText}>{ticket.priority} • {categoryName}</Text>
            </View>
            <View style={styles.metaRow}>
              <Ionicons name="person" size={16} color={colors.textSecondary} />
              <Text style={styles.metaText}>{assignedAgent}</Text>
            </View>
          </SectionCard>

          {role !== 'Customer' ? (
            <SectionCard title="Status controls">
              <View style={styles.chipRow}>
                {availableStatuses.length === 0 ? (
                  <Text style={styles.mutedText}>No further status changes.</Text>
                ) : (
                  availableStatuses.map((status) => (
                    <Pressable
                      key={status}
                      onPress={() => handleStatusChange(status)}
                      android_ripple={{ color: 'rgba(0,0,0,0.08)' }}
                      style={({ pressed }) => [styles.statusBtn, pressed && Platform.OS === 'ios' && { opacity: 0.7 }]}
                    >
                      <Text style={styles.statusBtnText}>{status}</Text>
                    </Pressable>
                  ))
                )}
              </View>
            </SectionCard>
          ) : null}

          {showCustomerActions ? (
            <SectionCard title="Resolution">
              <View style={styles.actionRow}>
                <Pressable
                  onPress={() => handleStatusChange('Closed')}
                  android_ripple={{ color: 'rgba(0,0,0,0.12)' }}
                  style={({ pressed }) => [styles.primaryBtn, pressed && Platform.OS === 'ios' && { opacity: 0.7 }]}
                >
                  <Text style={styles.primaryBtnText}>Confirm Close</Text>
                </Pressable>
                <Pressable
                  onPress={() => handleStatusChange('Reopened')}
                  android_ripple={{ color: 'rgba(0,0,0,0.08)' }}
                  style={({ pressed }) => [styles.secondaryBtn, pressed && Platform.OS === 'ios' && { opacity: 0.7 }]}
                >
                  <Text style={styles.secondaryBtnText}>Reopen</Text>
                </Pressable>
              </View>
            </SectionCard>
          ) : null}

          <SectionCard title="Attachments">
            {ticket.attachments.length === 0 ? (
              <Text style={styles.mutedText}>No attachments uploaded.</Text>
            ) : (
              ticket.attachments.map((attachment) => (
                <View key={attachment.id} style={styles.attachmentRow}>
                  <Ionicons name="document" size={16} color={colors.textSecondary} />
                  <Text style={styles.attachmentText}>{attachment.fileName}</Text>
                </View>
              ))
            )}
          </SectionCard>

          <SectionCard title="Comment thread">
            <FlatList
              data={commentItems}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => (
                <View style={styles.commentRow}>
                  <Text style={styles.commentAuthor}>{authorMap.get(item.authorId) || 'User'}</Text>
                  <Text style={styles.commentMessage}>{item.message}</Text>
                  <Text style={styles.commentMeta}>{new Date(item.createdAt).toLocaleString()}</Text>
                </View>
              )}
              ItemSeparatorComponent={() => <View style={styles.commentSeparator} />}
              scrollEnabled={false}
              showsVerticalScrollIndicator={false}
              removeClippedSubviews={Platform.OS === 'android'}
              initialNumToRender={10}
              maxToRenderPerBatch={10}
              windowSize={5}
            />
          </SectionCard>

          <SectionCard title={role === 'Customer' ? 'Add comment' : 'Reply'}>
            <TextInput
              value={message}
              onChangeText={setMessage}
              placeholder="Write a response"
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
            <TextInput
              value={attachmentLabel}
              onChangeText={setAttachmentLabel}
              placeholder="Optional attachment name"
              placeholderTextColor={colors.textDisabled}
              autoCapitalize="none"
              autoCorrect={false}
              returnKeyType="done"
              underlineColorAndroid="transparent"
              selectionColor={colors.primary}
              style={styles.input}
            />
            <Pressable
              onPress={handleAddComment}
              android_ripple={{ color: 'rgba(0,0,0,0.12)' }}
              style={({ pressed }) => [styles.primaryBtn, pressed && Platform.OS === 'ios' && { opacity: 0.7 }]}
            >
              <Text style={styles.primaryBtnText}>Send</Text>
            </Pressable>
          </SectionCard>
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
  ticketTitle: {
    fontSize: 18,
    fontWeight: '700',
    lineHeight: 21.6,
    letterSpacing: -0.4,
    color: colors.textPrimary,
    fontFamily: 'Inter-Bold',
  },
  ticketDescription: {
    marginTop: s(2),
    fontSize: 14,
    fontWeight: '400',
    lineHeight: 19.6,
    letterSpacing: 0.2,
    color: colors.textSecondary,
    fontFamily: 'Inter-Regular',
  },
  metaRow: {
    marginTop: s(2),
    flexDirection: 'row',
    alignItems: 'center',
  },
  metaText: {
    marginLeft: s(2),
    fontSize: 12,
    fontWeight: '500',
    lineHeight: 16.8,
    letterSpacing: 0.2,
    color: colors.textSecondary,
    fontFamily: 'Inter-Medium',
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  statusBtn: {
    paddingHorizontal: s(3),
    paddingVertical: s(2),
    borderRadius: s(4),
    backgroundColor: colors.primaryLight,
    marginRight: s(2),
    marginBottom: s(2),
  },
  statusBtnText: {
    fontSize: 12,
    fontWeight: '600',
    lineHeight: 16.8,
    letterSpacing: 0.2,
    color: colors.primary,
    fontFamily: 'Inter-SemiBold',
  },
  mutedText: {
    fontSize: 13,
    fontWeight: '500',
    lineHeight: 18.2,
    letterSpacing: 0.2,
    color: colors.textSecondary,
    fontFamily: 'Inter-Medium',
  },
  actionRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  primaryBtn: {
    backgroundColor: colors.primary,
    paddingVertical: s(2),
    paddingHorizontal: s(4),
    borderRadius: s(2),
    alignItems: 'center',
    marginRight: s(2),
    marginBottom: s(2),
  },
  primaryBtnText: {
    fontSize: 13,
    fontWeight: '600',
    lineHeight: 18.2,
    letterSpacing: 0.2,
    color: colors.textInverse,
    fontFamily: 'Inter-SemiBold',
  },
  secondaryBtn: {
    backgroundColor: colors.surface,
    paddingVertical: s(2),
    paddingHorizontal: s(4),
    borderRadius: s(2),
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    marginBottom: s(2),
  },
  secondaryBtnText: {
    fontSize: 13,
    fontWeight: '600',
    lineHeight: 18.2,
    letterSpacing: 0.2,
    color: colors.textSecondary,
    fontFamily: 'Inter-SemiBold',
  },
  attachmentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: s(2),
  },
  attachmentText: {
    marginLeft: s(2),
    fontSize: 13,
    fontWeight: '500',
    lineHeight: 18.2,
    letterSpacing: 0.2,
    color: colors.textSecondary,
    fontFamily: 'Inter-Medium',
  },
  commentRow: {
    paddingVertical: s(2),
  },
  commentAuthor: {
    fontSize: 13,
    fontWeight: '600',
    lineHeight: 18.2,
    letterSpacing: 0.2,
    color: colors.textPrimary,
    fontFamily: 'Inter-SemiBold',
  },
  commentMessage: {
    marginTop: s(1),
    fontSize: 13,
    fontWeight: '400',
    lineHeight: 18.2,
    letterSpacing: 0.2,
    color: colors.textSecondary,
    fontFamily: 'Inter-Regular',
  },
  commentMeta: {
    marginTop: s(1),
    fontSize: 11,
    fontWeight: '500',
    lineHeight: 15.4,
    letterSpacing: 0.2,
    color: colors.textDisabled,
    fontFamily: 'Inter-Medium',
  },
  commentSeparator: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: colors.border,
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
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyText: {
    fontSize: 16,
    fontWeight: '600',
    lineHeight: 22.4,
    letterSpacing: 0.2,
    color: colors.textSecondary,
    fontFamily: 'Inter-SemiBold',
  },
});
