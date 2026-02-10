import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '../../../hooks/useTheme';
import {
    ArrowLeft,
    TrendingUp,
    ShoppingBag,
    UserPlus,
    Check,
    ArrowRight,
} from 'lucide-react-native';

// Design tokens - Using #00e5ff as specified
const COLORS = {
    primary: '#00e5ff',
    backgroundDark: '#000000',
    surfaceDark: '#161616',
    surfaceActive: '#10282b',
    textPrimary: '#ffffff',
    textSecondary: '#9ca3af',
    borderDark: '#2A2A2A',
    white5: 'rgba(255,255,255,0.05)',
    white10: 'rgba(255,255,255,0.1)',
    white20: 'rgba(255,255,255,0.2)',
};

// Types
type GoalType = 'increase_orders' | 'boost_value' | 'win_back';

interface GoalOption {
    id: GoalType;
    title: string;
    description: string;
    icon: React.ElementType;
}

const GOALS: GoalOption[] = [
    {
        id: 'increase_orders',
        title: 'Increase Orders',
        description: 'Get more customers to order from you right now. Perfect for slow days.',
        icon: TrendingUp,
    },
    {
        id: 'boost_value',
        title: 'Boost Order Value',
        description: 'Encourage customers to spend more per order by offering tiered discounts.',
        icon: ShoppingBag,
    },
    {
        id: 'win_back',
        title: 'Win Back Customers',
        description: "Target customers who haven't ordered in 30 days to re-engage them.",
        icon: UserPlus,
    },
];

export const DiscountGoalScreen: React.FC = () => {
    const navigation = useNavigation();
    const { colors, isDarkMode } = useTheme();
    const [selectedGoal, setSelectedGoal] = useState<GoalType>('increase_orders');

    const renderGoalCard = (goal: GoalOption) => {
        const isSelected = selectedGoal === goal.id;
        const IconComponent = goal.icon;

        return (
            <TouchableOpacity
                key={goal.id}
                style={[
                    styles.goalCard,
                    isSelected && styles.goalCardActive,
                ]}
                onPress={() => setSelectedGoal(goal.id)}
                activeOpacity={0.8}
            >
                <View style={styles.goalCardHeader}>
                    <View style={[
                        styles.iconContainer,
                        isSelected && styles.iconContainerActive,
                    ]}>
                        <IconComponent size={28} color={COLORS.primary} />
                    </View>

                    <View style={[
                        styles.radioButton,
                        isSelected && styles.radioButtonActive,
                    ]}>
                        {isSelected && <Check size={16} color="#000" strokeWidth={3} />}
                    </View>
                </View>

                <View style={styles.goalTextContainer}>
                    <Text style={styles.goalTitle}>{goal.title}</Text>
                    <Text style={styles.goalDescription}>{goal.description}</Text>
                </View>
            </TouchableOpacity>
        );
    };

    return (
        <SafeAreaView style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity
                    style={styles.backButton}
                    onPress={() => navigation.goBack()}
                    activeOpacity={0.7}
                >
                    <ArrowLeft size={24} color="#fff" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>CREATE PROMOTION</Text>
                <View style={styles.headerSpacer} />
            </View>

            <ScrollView
                style={styles.content}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.contentContainer}
            >
                {/* Headline */}
                <View style={styles.headlineContainer}>
                    <Text style={styles.headline}>What is your main goal?</Text>
                    <Text style={styles.subheadline}>Select one to tailor your campaign.</Text>
                </View>

                {/* Goal Cards */}
                <View style={styles.goalsContainer}>
                    {GOALS.map(renderGoalCard)}
                </View>

                {/* Bottom Spacer */}
                <View style={styles.bottomSpacer} />
            </ScrollView>

            {/* Sticky Footer */}
            <View style={styles.footer}>
                <TouchableOpacity
                    style={styles.nextButton}
                    onPress={() => navigation.navigate('ConfigureDiscountScreen' as never)}
                    activeOpacity={0.8}
                >
                    <Text style={styles.nextButtonText}>Next</Text>
                    <ArrowRight size={20} color="#000" />
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.backgroundDark,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        paddingTop: 12,
        paddingBottom: 8,
        backgroundColor: COLORS.backgroundDark,
    },
    backButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
    },
    headerTitle: {
        fontSize: 14,
        fontWeight: '600',
        color: 'rgba(255,255,255,0.9)',
        letterSpacing: 1,
        textAlign: 'center',
        flex: 1,
    },
    headerSpacer: {
        width: 40,
    },
    content: {
        flex: 1,
    },
    contentContainer: {
        paddingHorizontal: 16,
        paddingBottom: 120,
    },
    headlineContainer: {
        paddingTop: 16,
        paddingBottom: 24,
        paddingHorizontal: 4,
    },
    headline: {
        fontSize: 32,
        fontWeight: '700',
        color: '#fff',
        lineHeight: 36,
        letterSpacing: -0.5,
    },
    subheadline: {
        fontSize: 14,
        color: COLORS.textSecondary,
        marginTop: 8,
    },
    goalsContainer: {
        gap: 16,
    },
    goalCard: {
        backgroundColor: COLORS.surfaceDark,
        borderRadius: 16,
        padding: 20,
        borderWidth: 1,
        borderColor: COLORS.white5,
        gap: 16,
    },
    goalCardActive: {
        backgroundColor: COLORS.surfaceActive,
        borderColor: COLORS.primary,
        borderWidth: 2,
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.1,
        shadowRadius: 10,
        elevation: 4,
    },
    goalCardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
    },
    iconContainer: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: COLORS.surfaceDark,
        borderWidth: 1,
        borderColor: COLORS.white10,
        justifyContent: 'center',
        alignItems: 'center',
    },
    iconContainerActive: {
        backgroundColor: `${COLORS.primary}10`,
        borderColor: `${COLORS.primary}20`,
    },
    radioButton: {
        width: 24,
        height: 24,
        borderRadius: 12,
        borderWidth: 2,
        borderColor: COLORS.white20,
        justifyContent: 'center',
        alignItems: 'center',
    },
    radioButtonActive: {
        backgroundColor: COLORS.primary,
        borderColor: COLORS.primary,
    },
    goalTextContainer: {
        gap: 4,
    },
    goalTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#fff',
    },
    goalDescription: {
        fontSize: 14,
        color: COLORS.textSecondary,
        lineHeight: 20,
    },
    bottomSpacer: {
        height: 20,
    },
    footer: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        padding: 16,
        paddingBottom: 32,
        backgroundColor: `${COLORS.backgroundDark}F2`,
    },
    nextButton: {
        backgroundColor: COLORS.primary,
        borderRadius: 12,
        height: 56,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
    },
    nextButtonText: {
        fontSize: 16,
        fontWeight: '700',
        color: '#000',
        letterSpacing: 0.5,
    },
});

export default DiscountGoalScreen;
