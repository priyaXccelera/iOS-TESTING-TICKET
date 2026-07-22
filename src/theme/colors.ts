export const colors = {
  primary: '#2F6FED',
  primaryDark: '#1F4EB6',
  primaryLight: '#E6EEFF',
  accent: '#22C55E',
  background: '#F5F7FB',
  surface: '#FFFFFF',
  card: '#FFFFFF',
  border: '#E2E8F0',
  textPrimary: '#0F172A',
  textSecondary: '#475569',
  textDisabled: '#94A3B8',
  textInverse: '#FFFFFF',
  success: '#16A34A',
  warning: '#F59E0B',
  error: '#EF4444',
  info: '#0EA5E9',
  shadowColor: '#000000',
} as const;

export type Colors = typeof colors;
