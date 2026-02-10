import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AuthNavigator } from './AuthNavigator';
import { OnboardingNavigator } from './OnboardingNavigator';
import { MainTabNavigator } from './MainTabNavigator';

export type RootStackParamList = {
    Auth: undefined;
    Onboarding: undefined;
    Main: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export const RootNavigator: React.FC = () => {
    // TODO: Add authentication state check from store
    const isAuthenticated = false;
    const hasCompletedOnboarding = false;

    // Determine initial route based on auth state
    const getInitialRouteName = (): keyof RootStackParamList => {
        if (!isAuthenticated) return 'Auth';
        if (!hasCompletedOnboarding) return 'Onboarding';
        return 'Main';
    };

    return (
        <NavigationContainer>
            <Stack.Navigator
                initialRouteName={getInitialRouteName()}
                screenOptions={{
                    headerShown: false,
                    animation: 'fade',
                }}>
                <Stack.Screen name="Auth" component={AuthNavigator} />
                <Stack.Screen name="Onboarding" component={OnboardingNavigator} />
                <Stack.Screen name="Main" component={MainTabNavigator} />
            </Stack.Navigator>
        </NavigationContainer>
    );
};

export default RootNavigator;

