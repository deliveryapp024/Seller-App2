import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text, StyleSheet } from 'react-native';
import { useTheme } from '../hooks/useTheme';
import { DashboardScreen } from '../features/operations';
import { MenuScreen } from '../features/menu/screens/MenuScreen';
import { InsightsScreen } from '../features/insights/screens/InsightsScreen';
import { OrdersNavigator } from './OrdersNavigator';
import { MoreNavigator } from './MoreNavigator';

export type MainTabParamList = {
    Home: undefined;
    Orders: undefined;
    Menu: undefined;
    Insights: undefined;
    More: undefined;
};

const Tab = createBottomTabNavigator<MainTabParamList>();

export const MainTabNavigator: React.FC = () => {
    const { colors, isDarkMode } = useTheme();

    return (
        <Tab.Navigator
            screenOptions={{
                headerShown: false,
                tabBarStyle: {
                    backgroundColor: isDarkMode ? '#0D1F1F' : '#FFFFFF',
                    borderTopColor: isDarkMode ? 'rgba(255,255,255,0.1)' : '#E5E5E5',
                    height: 70,
                    paddingBottom: 10,
                    paddingTop: 10,
                },
                tabBarActiveTintColor: colors.primary,
                tabBarInactiveTintColor: colors.textMuted,
                tabBarLabelStyle: {
                    fontSize: 11,
                    fontWeight: '600',
                },
            }}>
            <Tab.Screen
                name="Home"
                component={DashboardScreen}
                options={{
                    tabBarLabel: 'Home',
                    tabBarIcon: ({ color }) => (
                        <Text style={{ fontSize: 22 }}>🏠</Text>
                    ),
                }}
            />
            <Tab.Screen
                name="Orders"
                component={OrdersNavigator}
                options={{
                    tabBarLabel: 'Orders',
                    tabBarIcon: ({ color }) => (
                        <Text style={{ fontSize: 22 }}>📋</Text>
                    ),
                }}
            />
            <Tab.Screen
                name="Menu"
                component={MenuScreen}
                options={{
                    tabBarLabel: 'Menu',
                    tabBarIcon: ({ color }) => (
                        <Text style={{ fontSize: 22 }}>🍽️</Text>
                    ),
                }}
            />
            <Tab.Screen
                name="Insights"
                component={InsightsScreen}
                options={{
                    tabBarLabel: 'Insights',
                    tabBarIcon: ({ color }) => (
                        <Text style={{ fontSize: 22 }}>📊</Text>
                    ),
                }}
            />
            <Tab.Screen
                name="More"
                component={MoreNavigator}
                options={{
                    tabBarLabel: 'More',
                    tabBarIcon: ({ color }) => (
                        <Text style={{ fontSize: 22 }}>👤</Text>
                    ),
                }}
            />
        </Tab.Navigator>
    );
};

const styles = StyleSheet.create({
    placeholder: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    placeholderText: {
        fontSize: 32,
        fontWeight: '700',
        marginBottom: 8,
    },
    placeholderSubtext: {
        fontSize: 16,
    },
});

export default MainTabNavigator;
