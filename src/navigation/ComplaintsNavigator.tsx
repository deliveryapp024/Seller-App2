import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ComplaintsInboxScreen } from '../features/complaints/screens/ComplaintsInboxScreen';
import { ComplaintDetailScreen } from '../features/complaints/screens/ComplaintDetailScreen';
import { ResolutionScreen } from '../features/complaints/screens/ResolutionScreen';

export type ComplaintsStackParamList = {
    ComplaintsInbox: undefined;
    ComplaintDetail: { complaintId: string };
    Resolution: { complaintId: string };
};

const Stack = createNativeStackNavigator<ComplaintsStackParamList>();

export const ComplaintsNavigator: React.FC = () => {
    return (
        <Stack.Navigator
            screenOptions={{
                headerShown: false,
                animation: 'slide_from_right',
            }}>
            <Stack.Screen name="ComplaintsInbox" component={ComplaintsInboxScreen} />
            <Stack.Screen name="ComplaintDetail" component={ComplaintDetailScreen} />
            <Stack.Screen name="Resolution" component={ResolutionScreen} />
        </Stack.Navigator>
    );
};

export default ComplaintsNavigator;
