import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { OrdersScreen } from '../features/orders/screens/OrdersScreen';
import { OrderHistoryScreen } from '../features/orders/screens/OrderHistoryScreen';
import { OrderDetailScreen } from '../features/orders/screens/OrderDetailScreen';

export type OrdersStackParamList = {
    LiveOrders: undefined;
    OrderHistory: undefined;
    OrderDetail: { orderId: string };
};

const Stack = createNativeStackNavigator<OrdersStackParamList>();

export const OrdersNavigator: React.FC = () => {
    return (
        <Stack.Navigator
            screenOptions={{
                headerShown: false,
                animation: 'slide_from_right',
            }}>
            <Stack.Screen name="LiveOrders" component={OrdersScreen} />
            <Stack.Screen name="OrderHistory" component={OrderHistoryScreen} />
            <Stack.Screen name="OrderDetail" component={OrderDetailScreen} />
        </Stack.Navigator>
    );
};

export default OrdersNavigator;
