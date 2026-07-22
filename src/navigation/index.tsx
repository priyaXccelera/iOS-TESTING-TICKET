import React from 'react';
import { Platform, StyleSheet } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { NavigatorScreenParams } from '@react-navigation/native';
import LoginScreen from '../screens/LoginScreen';
import SignupScreen from '../screens/SignupScreen';
import MyTicketsScreen from '../screens/MyTicketsScreen';
import CreateTicketScreen from '../screens/CreateTicketScreen';
import QueueScreen from '../screens/QueueScreen';
import TicketDetailScreen from '../screens/TicketDetailScreen';
import CategoriesScreen from '../screens/CategoriesScreen';
import UsersScreen from '../screens/UsersScreen';
import DashboardScreen from '../screens/DashboardScreen';
import NotFoundScreen from '../screens/NotFoundScreen';
import { colors } from '../theme/colors';
import { s } from '../theme/spacing';
import { UserRole } from '../types';

export type CustomerTabParamList = {
  MyTickets: undefined;
  CreateTicket: undefined;
};

export type AdminTabParamList = {
  Dashboard: undefined;
  Queue: { role: UserRole } | undefined;
  Categories: undefined;
  Users: undefined;
};

export type RootStackParamList = {
  Login: undefined;
  Signup: undefined;
  CustomerTabs: NavigatorScreenParams<CustomerTabParamList> | undefined;
  AgentQueue: { role: UserRole } | undefined;
  AdminTabs: NavigatorScreenParams<AdminTabParamList> | undefined;
  TicketDetail: { id: string; role: UserRole };
  NotFound: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();
const CustomerTabs = createBottomTabNavigator<CustomerTabParamList>();
const AdminTabs = createBottomTabNavigator<AdminTabParamList>();

function CustomerTabNavigator() {
  return (
    <CustomerTabs.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: colors.border,
          borderTopWidth: StyleSheet.hairlineWidth,
          height: Platform.select({ ios: 83, android: 60, default: 60 }),
          paddingBottom: Platform.select({ ios: 28, android: 8, default: 8 }),
          paddingTop: s(2),
          ...Platform.select({ android: { elevation: 8 }, ios: {}, default: {} }),
        },
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textSecondary,
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '500',
          fontFamily: 'Inter-Medium',
        },
      }}
    >
      <CustomerTabs.Screen
        name="MyTickets"
        component={MyTicketsScreen}
        options={{
          title: 'My Tickets',
          tabBarIcon: ({ color, size }) => <Ionicons name="list" size={size} color={color} />,
        }}
      />
      <CustomerTabs.Screen
        name="CreateTicket"
        component={CreateTicketScreen}
        options={{
          title: 'Create',
          tabBarIcon: ({ color, size }) => <Ionicons name="add-circle" size={size} color={color} />,
        }}
      />
    </CustomerTabs.Navigator>
  );
}

function AdminTabNavigator() {
  return (
    <AdminTabs.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: colors.border,
          borderTopWidth: StyleSheet.hairlineWidth,
          height: Platform.select({ ios: 83, android: 60, default: 60 }),
          paddingBottom: Platform.select({ ios: 28, android: 8, default: 8 }),
          paddingTop: s(2),
          ...Platform.select({ android: { elevation: 8 }, ios: {}, default: {} }),
        },
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textSecondary,
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '500',
          fontFamily: 'Inter-Medium',
        },
      }}
    >
      <AdminTabs.Screen
        name="Dashboard"
        component={DashboardScreen}
        options={{
          tabBarIcon: ({ color, size }) => <Ionicons name="analytics" size={size} color={color} />,
        }}
      />
      <AdminTabs.Screen
        name="Queue"
        component={QueueScreen}
        initialParams={{ role: 'Admin' }}
        options={{
          tabBarIcon: ({ color, size }) => <Ionicons name="file-tray-full" size={size} color={color} />,
        }}
      />
      <AdminTabs.Screen
        name="Categories"
        component={CategoriesScreen}
        options={{
          tabBarIcon: ({ color, size }) => <Ionicons name="pricetags" size={size} color={color} />,
        }}
      />
      <AdminTabs.Screen
        name="Users"
        component={UsersScreen}
        options={{
          tabBarIcon: ({ color, size }) => <Ionicons name="people" size={size} color={color} />,
        }}
      />
    </AdminTabs.Navigator>
  );
}

export function RootNavigator() {
  return (
    <Stack.Navigator
      initialRouteName="Login"
      screenOptions={{
        headerStyle: {
          backgroundColor: colors.surface,
          ...Platform.select({ android: { elevation: 4 }, ios: {}, default: {} }),
        },
        headerTitleStyle: {
          fontFamily: 'Inter-SemiBold',
          fontWeight: '600',
          fontSize: 17,
          color: colors.textPrimary,
          letterSpacing: Platform.select({ ios: -0.4, android: 0, default: 0 }),
        } as any,
        headerTintColor: colors.primary,
        headerBackTitleVisible: false,
        headerShadowVisible: true,
      }}
    >
      <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
      <Stack.Screen name="Signup" component={SignupScreen} options={{ headerShown: false }} />
      <Stack.Screen name="CustomerTabs" component={CustomerTabNavigator} options={{ headerShown: false }} />
      <Stack.Screen
        name="AgentQueue"
        component={QueueScreen}
        initialParams={{ role: 'Agent' }}
        options={{ title: 'Queue' }}
      />
      <Stack.Screen name="AdminTabs" component={AdminTabNavigator} options={{ headerShown: false }} />
      <Stack.Screen name="TicketDetail" component={TicketDetailScreen} options={{ title: 'Ticket Detail' }} />
      <Stack.Screen name="NotFound" component={NotFoundScreen} options={{ title: 'Not Found' }} />
    </Stack.Navigator>
  );
}
