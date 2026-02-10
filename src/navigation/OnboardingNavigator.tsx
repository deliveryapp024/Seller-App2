import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import {
    OutletDetailsScreen,
    LocationSetupScreen,
    BankTaxScreen,
    CreateCategoryScreen,
    AddMenuItemScreen,
    SuccessScreen,
} from '../features/onboarding';

export type OnboardingStackParamList = {
    OutletDetails: undefined;
    LocationSetup: { outletData: any };
    BankTax: { outletData: any };
    CreateCategory: { outletData: any };
    AddMenuItem: { outletData: any };
    Success: { outletData: any };
};

const Stack = createNativeStackNavigator<OnboardingStackParamList>();

export const OnboardingNavigator: React.FC = () => {
    return (
        <Stack.Navigator
            screenOptions={{
                headerShown: false,
                animation: 'slide_from_right',
            }}>
            <Stack.Screen name="OutletDetails" component={OutletDetailsScreen} />
            <Stack.Screen name="LocationSetup" component={LocationSetupScreen} />
            <Stack.Screen name="BankTax" component={BankTaxScreen} />
            <Stack.Screen name="CreateCategory" component={CreateCategoryScreen} />
            <Stack.Screen name="AddMenuItem" component={AddMenuItemScreen} />
            <Stack.Screen name="Success" component={SuccessScreen} />
        </Stack.Navigator>
    );
};

export default OnboardingNavigator;
