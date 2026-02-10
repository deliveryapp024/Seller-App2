import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
// Hub screen
import { MoreHubScreen } from '../features/settings/screens/MoreHubScreen';
// Settings screens
import { SettingsScreen } from '../features/settings/screens/SettingsScreen';
import { EditProfileScreen } from '../features/settings/screens/EditProfileScreen';
import { EditScheduleScreen } from '../features/settings/screens/EditScheduleScreen';
import { TimeOffScreen } from '../features/settings/screens/TimeOffScreen';
// Complaints screens
import { ComplaintsInboxScreen } from '../features/complaints/screens/ComplaintsInboxScreen';
import { ComplaintDetailScreen } from '../features/complaints/screens/ComplaintDetailScreen';
import { ResolutionScreen } from '../features/complaints/screens/ResolutionScreen';
// Reviews screens
import { ReviewsScreen } from '../features/reviews/screens/ReviewsScreen';
import { ReplyReviewScreen } from '../features/reviews/screens/ReplyReviewScreen';
import { ItemRatingsScreen } from '../features/reviews/screens/ItemRatingsScreen';
// Support screens
import { HelpCenterScreen } from '../features/support/screens/HelpCenterScreen';
import { FAQDetailScreen } from '../features/support/screens/FAQDetailScreen';
import { RaiseTicketScreen } from '../features/support/screens/RaiseTicketScreen';
import { LiveChatScreen } from '../features/support/screens/LiveChatScreen';

export type MoreStackParamList = {
    // Hub screen
    MoreHome: undefined;
    // Settings flow
    OutletSettings: undefined;
    EditProfile: undefined;
    EditSchedule: undefined;
    TimeOff: undefined;
    // Complaints flow
    ComplaintsInbox: undefined;
    ComplaintDetail: { complaintId: string };
    Resolution: { complaintId: string };
    // Reviews flow
    ReviewsOverview: undefined;
    ReplyReview: { reviewId: string };
    ItemRatings: undefined;
    // Support flow
    HelpCenter: undefined;
    FAQDetail: { faqId: string };
    RaiseTicket: undefined;
    LiveChat: { ticketId?: string };
};

const Stack = createNativeStackNavigator<MoreStackParamList>();

export const MoreNavigator: React.FC = () => {
    return (
        <Stack.Navigator
            screenOptions={{
                headerShown: false,
                animation: 'slide_from_right',
            }}>
            {/* Main hub - Menu with links to all sections */}
            <Stack.Screen name="MoreHome" component={MoreHubScreen} />

            {/* Settings flow */}
            <Stack.Screen name="OutletSettings" component={SettingsScreen} />
            <Stack.Screen name="EditProfile" component={EditProfileScreen} />
            <Stack.Screen name="EditSchedule" component={EditScheduleScreen} />
            <Stack.Screen name="TimeOff" component={TimeOffScreen} />

            {/* Complaints flow */}
            <Stack.Screen name="ComplaintsInbox" component={ComplaintsInboxScreen} />
            <Stack.Screen name="ComplaintDetail" component={ComplaintDetailScreen} />
            <Stack.Screen name="Resolution" component={ResolutionScreen} />

            {/* Reviews flow */}
            <Stack.Screen name="ReviewsOverview" component={ReviewsScreen} />
            <Stack.Screen name="ReplyReview" component={ReplyReviewScreen} />
            <Stack.Screen name="ItemRatings" component={ItemRatingsScreen} />

            {/* Support flow */}
            <Stack.Screen name="HelpCenter" component={HelpCenterScreen} />
            <Stack.Screen name="FAQDetail" component={FAQDetailScreen} />
            <Stack.Screen name="RaiseTicket" component={RaiseTicketScreen} />
            <Stack.Screen name="LiveChat" component={LiveChatScreen} />
        </Stack.Navigator>
    );
};

export default MoreNavigator;
