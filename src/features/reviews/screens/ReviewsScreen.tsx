import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '../../../hooks/useTheme';
import {
    Filter,
    Star,
    ThumbsUp,
    ThumbsDown,
    Reply,
} from 'lucide-react-native';

// Design tokens
const COLORS = {
    primary: '#0ddbf2',
    backgroundDark: '#000000',
    surfaceDark: '#121212',
    surfaceHighlight: '#1C1C1E',
    textPrimary: '#ffffff',
    textSecondary: '#9ca3af',
    success: '#4ade80',
    error: '#f87171',
    white5: 'rgba(255,255,255,0.05)',
    white10: 'rgba(255,255,255,0.1)',
};

// Types
type FilterType = 'all' | 'unreplied' | 'photos' | 'critical';

interface Review {
    id: string;
    customerName: string;
    avatar?: string;
    initials?: string;
    rating: number;
    timeAgo: string;
    orderType: string;
    tags: string[];
    reviewText: string;
    hasReplied: boolean;
}

// Mock data
const RATING_DATA = [
    { stars: 5, percentage: 75 },
    { stars: 4, percentage: 15 },
    { stars: 3, percentage: 6 },
    { stars: 2, percentage: 2 },
    { stars: 1, percentage: 2 },
];

const MOCK_REVIEWS: Review[] = [
    {
        id: '1',
        customerName: 'Sarah J.',
        avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBfEDvaor8nBFTaWGcXc0RVyKfuAe-0IVfFbH99Q7rsQU1DJIgCGu9L1pL_pQ5fP8U72mYKxdyFSaom7YajDq0EMitXDBmNdtscJN0zPkJJHaAWFcRtpkzsAVvBlHwZSflJtxws_TXorKz14_HBRSk_vAcZfNkKgBjHAy-bS11N5jJVv5TLJPhWaIMkEju1B-zvUMK-KVKNVZrRgH4e1azhzEbx2nYL0vwSP2epDKYrVmZWpMnocZwrnTwIj2Rn--w3jCaSb46Gzh0',
        rating: 5,
        timeAgo: '2h ago',
        orderType: 'Takeout',
        tags: ['Butter Chicken', 'Garlic Naan'],
        reviewText: 'Loved the Butter Chicken! Best in town. The sauce was perfectly creamy and the naan was fresh. Will definitely order again this weekend!',
        hasReplied: false,
    },
    {
        id: '2',
        customerName: 'Mike T.',
        avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCcNzn530Z8XU8fscrenpNyq_dZFRnG1DPRFZw8mDoHe-atD3o4d12wctXTd58NYSpqasXF1EO4d7ZRrUJNFUgBtDBddw9zeJsSUps2EfiWt5Z6r8uzCydhZmfxgK5AIj9gMfaiZiiMdneZChUs6nxodWlUNWChZyEg-hq9T2uLw0WqYbSTlbyQkBhTEiVRPoCi_NW3wjAzU_C2EEziexkR3ScWhXjWa8MiYadzPP26fpsm1TzI24E0X9hpq9Y_5S632EXfriLY8Z4',
        rating: 3,
        timeAgo: '5h ago',
        orderType: 'Delivery',
        tags: ['Spicy Wings'],
        reviewText: 'Delivery was late by 20 minutes, but the food was okay. Wings were a bit cold by the time they arrived.',
        hasReplied: false,
    },
    {
        id: '3',
        customerName: 'Chloe H.',
        initials: 'CH',
        rating: 5,
        timeAgo: '1d ago',
        orderType: 'Dine-in',
        tags: ['Truffle Pasta', 'Tiramisu'],
        reviewText: 'Absolutely stellar experience. The truffle pasta is to die for! Server was very attentive.',
        hasReplied: true,
    },
];

// Star Rating Component
const StarRating = ({ rating, size = 14 }: { rating: number; size?: number }) => {
    return (
        <View style={styles.starRow}>
            {[...Array(5)].map((_, index) => (
                <Star
                    key={index}
                    size={size}
                    color={index < rating ? COLORS.primary : COLORS.white10}
                    fill={index < rating ? COLORS.primary : 'transparent'}
                />
            ))}
        </View>
    );
};

export const ReviewsScreen: React.FC = () => {
    const navigation = useNavigation();
    const { colors, isDarkMode } = useTheme();
    const [activeFilter, setActiveFilter] = useState<FilterType>('all');

    const filters: { key: FilterType; label: string }[] = [
        { key: 'all', label: 'All Reviews' },
        { key: 'unreplied', label: 'Unreplied' },
        { key: 'photos', label: 'With Photos' },
        { key: 'critical', label: 'Critical' },
    ];

    const renderReviewCard = (review: Review) => {
        const needsReply = !review.hasReplied;

        return (
            <View key={review.id} style={styles.reviewCard}>
                {/* Header */}
                <View style={styles.reviewHeader}>
                    <View style={styles.reviewUser}>
                        {review.avatar ? (
                            <Image source={{ uri: review.avatar }} style={styles.avatar} />
                        ) : (
                            <View style={[styles.avatar, styles.initialsAvatar]}>
                                <Text style={styles.initialsText}>{review.initials}</Text>
                            </View>
                        )}
                        <View>
                            <Text style={styles.customerName}>{review.customerName}</Text>
                            <View style={styles.ratingRow}>
                                <StarRating rating={review.rating} />
                                <Text style={styles.timeAgo}>• {review.timeAgo}</Text>
                            </View>
                        </View>
                    </View>
                    <View style={styles.orderTypeBadge}>
                        <Text style={styles.orderTypeText}>{review.orderType}</Text>
                    </View>
                </View>

                {/* Tags */}
                <View style={styles.tagsContainer}>
                    {review.tags.map((tag, index) => (
                        <View
                            key={index}
                            style={[
                                styles.tag,
                                index === 0 && styles.tagPrimary,
                            ]}
                        >
                            <Text
                                style={[
                                    styles.tagText,
                                    index === 0 && styles.tagTextPrimary,
                                ]}
                            >
                                {tag}
                            </Text>
                        </View>
                    ))}
                </View>

                {/* Review Text */}
                <Text style={styles.reviewText}>{review.reviewText}</Text>

                {/* Reply Button */}
                <View style={styles.replyContainer}>
                    <TouchableOpacity
                        style={[
                            styles.replyButton,
                            needsReply && styles.replyButtonPrimary,
                        ]}
                        activeOpacity={0.8}
                        onPress={() => navigation.navigate('ReplyReviewScreen' as never)}
                    >
                        <Reply
                            size={16}
                            color={needsReply ? '#000' : COLORS.textPrimary}
                        />
                        <Text
                            style={[
                                styles.replyButtonText,
                                needsReply && styles.replyButtonTextPrimary,
                            ]}
                        >
                            {needsReply ? 'Reply Now' : 'Reply'}
                        </Text>
                    </TouchableOpacity>
                </View>
            </View>
        );
    };

    return (
        <SafeAreaView style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Reviews & Ratings</Text>
                <TouchableOpacity style={styles.filterButton} activeOpacity={0.7}>
                    <Filter size={22} color="#fff" />
                </TouchableOpacity>
            </View>

            <ScrollView
                style={styles.content}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.contentContainer}
            >
                {/* Hero Rating Summary */}
                <View style={styles.ratingCard}>
                    <View style={styles.ratingHeader}>
                        <View>
                            <View style={styles.ratingScoreRow}>
                                <Text style={styles.ratingScore}>4.8</Text>
                                <Text style={styles.ratingOutOf}>out of 5</Text>
                            </View>
                            <Text style={styles.ratingCount}>Based on 1,240 reviews</Text>
                        </View>
                        <View style={styles.ratingIconContainer}>
                            <Star size={32} color={COLORS.primary} fill={COLORS.primary} />
                        </View>
                    </View>

                    <View style={styles.divider} />

                    {/* Rating Distribution */}
                    <View style={styles.distributionContainer}>
                        {RATING_DATA.map((item) => (
                            <View key={item.stars} style={styles.distributionRow}>
                                <Text style={styles.distributionLabel}>{item.stars}</Text>
                                <View style={styles.progressBarContainer}>
                                    <View
                                        style={[
                                            styles.progressBar,
                                            { width: `${item.percentage}%`, opacity: item.stars === 5 ? 1 : item.stars === 4 ? 0.8 : item.stars === 3 ? 0.6 : item.stars === 2 ? 0.4 : 0.2 },
                                        ]}
                                    />
                                </View>
                                <Text style={styles.distributionPercentage}>
                                    {item.percentage}%
                                </Text>
                            </View>
                        ))}
                    </View>
                </View>

                {/* Sentiment Stats */}
                <View style={styles.statsContainer}>
                    <View style={styles.statCard}>
                        <View style={styles.statHeader}>
                            <View style={styles.statIconContainer}>
                                <ThumbsUp size={18} color={COLORS.success} />
                            </View>
                            <View style={styles.statBadge}>
                                <Text style={styles.statBadgeTextPositive}>+2.4%</Text>
                            </View>
                        </View>
                        <Text style={styles.statValue}>85%</Text>
                        <Text style={styles.statLabel}>Positive Sentiment</Text>
                    </View>

                    <View style={styles.statCard}>
                        <View style={styles.statHeader}>
                            <View style={[styles.statIconContainer, styles.statIconContainerNegative]}>
                                <ThumbsDown size={18} color={COLORS.error} />
                            </View>
                            <View style={[styles.statBadge, styles.statBadgeNegative]}>
                                <Text style={styles.statBadgeTextNegative}>-1.2%</Text>
                            </View>
                        </View>
                        <Text style={styles.statValue}>15%</Text>
                        <Text style={styles.statLabel}>Negative Sentiment</Text>
                    </View>
                </View>

                {/* Filter Chips */}
                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.filterChipsContainer}
                >
                    {filters.map((filter) => (
                        <TouchableOpacity
                            key={filter.key}
                            style={[
                                styles.filterChip,
                                activeFilter === filter.key && styles.filterChipActive,
                            ]}
                            onPress={() => setActiveFilter(filter.key)}
                            activeOpacity={0.8}
                        >
                            <Text
                                style={[
                                    styles.filterChipText,
                                    activeFilter === filter.key && styles.filterChipTextActive,
                                ]}
                            >
                                {filter.label}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </ScrollView>

                {/* Recent Feedback */}
                <View style={styles.reviewsSection}>
                    <Text style={styles.sectionTitle}>Recent Feedback</Text>
                    <View style={styles.reviewsList}>
                        {MOCK_REVIEWS.map(renderReviewCard)}
                    </View>
                </View>

                {/* Bottom Spacer */}
                <View style={styles.bottomSpacer} />
            </ScrollView>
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
        paddingVertical: 12,
        backgroundColor: `${COLORS.backgroundDark}CC`,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.surfaceHighlight,
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: '#fff',
    },
    filterButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: COLORS.surfaceHighlight,
        justifyContent: 'center',
        alignItems: 'center',
    },
    content: {
        flex: 1,
    },
    contentContainer: {
        padding: 16,
        paddingBottom: 100,
    },
    ratingCard: {
        backgroundColor: COLORS.surfaceDark,
        borderRadius: 16,
        padding: 20,
        borderWidth: 1,
        borderColor: COLORS.surfaceHighlight,
        marginBottom: 16,
    },
    ratingHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
    ratingScoreRow: {
        flexDirection: 'row',
        alignItems: 'baseline',
        gap: 8,
    },
    ratingScore: {
        fontSize: 48,
        fontWeight: '900',
        color: '#fff',
        letterSpacing: -1,
    },
    ratingOutOf: {
        fontSize: 14,
        color: COLORS.textSecondary,
        fontWeight: '500',
    },
    ratingCount: {
        fontSize: 14,
        color: COLORS.textSecondary,
        marginTop: 4,
    },
    ratingIconContainer: {
        width: 64,
        height: 64,
        borderRadius: 32,
        backgroundColor: COLORS.surfaceHighlight,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: `${COLORS.primary}20`,
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.3,
        shadowRadius: 15,
        elevation: 8,
    },
    divider: {
        height: 1,
        backgroundColor: COLORS.surfaceHighlight,
        marginBottom: 16,
    },
    distributionContainer: {
        gap: 10,
    },
    distributionRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    distributionLabel: {
        width: 20,
        fontSize: 12,
        fontWeight: '700',
        color: '#fff',
        textAlign: 'center',
    },
    progressBarContainer: {
        flex: 1,
        height: 8,
        backgroundColor: COLORS.surfaceHighlight,
        borderRadius: 4,
        overflow: 'hidden',
    },
    progressBar: {
        height: '100%',
        backgroundColor: COLORS.primary,
        borderRadius: 4,
    },
    distributionPercentage: {
        width: 40,
        fontSize: 12,
        fontWeight: '500',
        color: COLORS.textSecondary,
        textAlign: 'right',
    },
    statsContainer: {
        flexDirection: 'row',
        gap: 12,
        marginBottom: 16,
    },
    statCard: {
        flex: 1,
        backgroundColor: COLORS.surfaceDark,
        borderRadius: 16,
        padding: 16,
        borderWidth: 1,
        borderColor: COLORS.surfaceHighlight,
        height: 128,
        justifyContent: 'space-between',
    },
    statHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
    },
    statIconContainer: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: `${COLORS.success}10`,
        justifyContent: 'center',
        alignItems: 'center',
    },
    statIconContainerNegative: {
        backgroundColor: `${COLORS.error}10`,
    },
    statBadge: {
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 12,
        backgroundColor: `${COLORS.success}10`,
    },
    statBadgeNegative: {
        backgroundColor: `${COLORS.error}10`,
    },
    statBadgeTextPositive: {
        fontSize: 12,
        fontWeight: '600',
        color: COLORS.success,
    },
    statBadgeTextNegative: {
        fontSize: 12,
        fontWeight: '600',
        color: COLORS.error,
    },
    statValue: {
        fontSize: 28,
        fontWeight: '700',
        color: '#fff',
    },
    statLabel: {
        fontSize: 12,
        fontWeight: '500',
        color: COLORS.textSecondary,
    },
    filterChipsContainer: {
        flexDirection: 'row',
        gap: 10,
        marginBottom: 20,
    },
    filterChip: {
        paddingHorizontal: 20,
        paddingVertical: 8,
        borderRadius: 20,
        backgroundColor: COLORS.surfaceHighlight,
        borderWidth: 1,
        borderColor: COLORS.white5,
    },
    filterChipActive: {
        backgroundColor: COLORS.primary,
        borderColor: COLORS.primary,
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.4,
        shadowRadius: 10,
        elevation: 4,
    },
    filterChipText: {
        fontSize: 14,
        fontWeight: '500',
        color: '#fff',
    },
    filterChipTextActive: {
        color: '#000',
        fontWeight: '600',
    },
    reviewsSection: {
        marginBottom: 16,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#fff',
        marginBottom: 12,
        marginLeft: 4,
    },
    reviewsList: {
        gap: 12,
    },
    reviewCard: {
        backgroundColor: COLORS.surfaceDark,
        borderRadius: 16,
        padding: 16,
        borderWidth: 1,
        borderColor: COLORS.surfaceHighlight,
        gap: 12,
    },
    reviewHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
    },
    reviewUser: {
        flexDirection: 'row',
        gap: 12,
    },
    avatar: {
        width: 40,
        height: 40,
        borderRadius: 20,
    },
    initialsAvatar: {
        backgroundColor: '#166534',
        justifyContent: 'center',
        alignItems: 'center',
    },
    initialsText: {
        fontSize: 14,
        fontWeight: '700',
        color: '#86efac',
    },
    customerName: {
        fontSize: 14,
        fontWeight: '700',
        color: '#fff',
        marginBottom: 4,
    },
    ratingRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },
    starRow: {
        flexDirection: 'row',
        gap: 2,
    },
    timeAgo: {
        fontSize: 12,
        color: COLORS.textSecondary,
    },
    orderTypeBadge: {
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 6,
        backgroundColor: COLORS.surfaceHighlight,
        borderWidth: 1,
        borderColor: COLORS.white5,
    },
    orderTypeText: {
        fontSize: 10,
        fontWeight: '500',
        color: COLORS.textSecondary,
    },
    tagsContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
    },
    tag: {
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 12,
        backgroundColor: COLORS.surfaceHighlight,
    },
    tagPrimary: {
        backgroundColor: `${COLORS.primary}10`,
        borderWidth: 1,
        borderColor: `${COLORS.primary}20`,
    },
    tagText: {
        fontSize: 12,
        fontWeight: '500',
        color: COLORS.textSecondary,
    },
    tagTextPrimary: {
        color: COLORS.primary,
    },
    reviewText: {
        fontSize: 14,
        color: COLORS.textSecondary,
        lineHeight: 20,
    },
    replyContainer: {
        paddingTop: 12,
        borderTopWidth: 1,
        borderTopColor: COLORS.surfaceHighlight,
        alignItems: 'flex-end',
    },
    replyButton: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 20,
        backgroundColor: COLORS.surfaceHighlight,
        borderWidth: 1,
        borderColor: COLORS.white5,
    },
    replyButtonPrimary: {
        backgroundColor: COLORS.primary,
        borderColor: COLORS.primary,
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.3,
        shadowRadius: 10,
        elevation: 4,
    },
    replyButtonText: {
        fontSize: 12,
        fontWeight: '700',
        color: '#fff',
    },
    replyButtonTextPrimary: {
        color: '#000',
    },
    bottomSpacer: {
        height: 80,
    },
});

export default ReviewsScreen;
