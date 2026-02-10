import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ReviewsScreen } from '../features/reviews/screens/ReviewsScreen';
import { ReplyReviewScreen } from '../features/reviews/screens/ReplyReviewScreen';
import { ItemRatingsScreen } from '../features/reviews/screens/ItemRatingsScreen';

export type ReviewsStackParamList = {
    ReviewsOverview: undefined;
    ReplyReview: { reviewId: string };
    ItemRatings: undefined;
};

const Stack = createNativeStackNavigator<ReviewsStackParamList>();

export const ReviewsNavigator: React.FC = () => {
    return (
        <Stack.Navigator
            screenOptions={{
                headerShown: false,
                animation: 'slide_from_right',
            }}>
            <Stack.Screen name="ReviewsOverview" component={ReviewsScreen} />
            <Stack.Screen name="ReplyReview" component={ReplyReviewScreen} />
            <Stack.Screen name="ItemRatings" component={ItemRatingsScreen} />
        </Stack.Navigator>
    );
};

export default ReviewsNavigator;
