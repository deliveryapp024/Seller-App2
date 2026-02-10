import React from 'react';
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
    ChevronLeft,
    CheckCircle2,
    MessageCircle,
    Receipt,
    ChefHat,
    ShoppingBag,
    Bike,
    Star,
    AlertTriangle,
    Printer,
} from 'lucide-react-native';

// Design tokens from mockup
const COLORS = {
    primary: '#0df2f2',
    backgroundDark: '#000000',
    surfaceDark: '#121212',
    surfaceLight: '#171717',
    textPrimary: '#ffffff',
    textSecondary: '#9ca3af',
    textMuted: '#6b7280',
    success: '#22c55e',
    error: '#f87171',
    white5: 'rgba(255,255,255,0.05)',
    white10: 'rgba(255,255,255,0.1)',
    white20: 'rgba(255,255,255,0.2)',
};

// Types
interface TimelineEvent {
    id: string;
    title: string;
    time: string;
    subtitle: string;
    icon: 'receipt' | 'skillet' | 'bag' | 'bike';
    isLast?: boolean;
}

interface OrderItem {
    id: string;
    quantity: number;
    name: string;
    addon?: string;
    price: string;
}

// Mock data
const MOCK_ORDER = {
    id: '#8821-992',
    status: 'Delivered' as const,
    date: 'Today • 1:25 PM',
    customer: {
        name: 'Alex M.',
        avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAjZwopT0lbRhzDvgGIgdtdf3cesrN6qqk8d-v2A20AyGPDyqyYhY1nvD3G0uBK5Zs8CxWxpP2C6lx6QtyCahWqqbKmQZjQlzYRN4pI5Ol0l5RIWVCvQGIHgu1xUIDGHL1rpZJxV88sKgrcuSDT-mglr2qA_s8v3KDs6nY5FZ-EQOLhfita2g4hTOu6X9zSkT8GjR7sukzqG8hOwy-bY8z5tuoI33HzU3fIqgWV72l_mAXhZFG4N_dgQr5HNAEluOaDT422lDGV0jo',
        type: 'Regular Customer',
        orderCount: 5,
    },
    timeline: [
        {
            id: '1',
            title: 'Accepted',
            time: '12:45 PM',
            subtitle: 'Order automatically confirmed',
            icon: 'receipt' as const,
        },
        {
            id: '2',
            title: 'Prepared',
            time: '1:05 PM',
            subtitle: 'Ready for pickup',
            icon: 'skillet' as const,
        },
        {
            id: '3',
            title: 'Picked up',
            time: '1:10 PM',
            subtitle: 'Courier: David J.',
            icon: 'bag' as const,
        },
        {
            id: '4',
            title: 'Delivered',
            time: '1:25 PM',
            subtitle: 'Handed to customer',
            icon: 'bike' as const,
            isLast: true,
        },
    ] as TimelineEvent[],
    items: [
        {
            id: '1',
            quantity: 1,
            name: 'Spicy Tuna Roll',
            addon: '+ Avocado ($2.00)',
            price: '$14.00',
        },
        {
            id: '2',
            quantity: 2,
            name: 'Miso Soup',
            price: '$10.00',
        },
    ] as OrderItem[],
    financials: {
        itemTotal: '$24.00',
        tax: '$2.10',
        commission: '-$4.80',
        netPayout: '$21.30',
    },
    feedback: {
        rating: 5.0,
        review: '"Great packaging! The sushi stayed fresh and the soup was still hot. Delivery was super fast too."',
    },
};

// Icon mapping
const TimelineIcon = ({ icon }: { icon: string }) => {
    const iconProps = { size: 24, color: COLORS.primary };
    switch (icon) {
        case 'receipt':
            return <Receipt {...iconProps} />;
        case 'skillet':
            return <ChefHat {...iconProps} />;
        case 'bag':
            return <ShoppingBag {...iconProps} />;
        case 'bike':
            return <Bike {...iconProps} />;
        default:
            return <Receipt {...iconProps} />;
    }
};

// Star rating component
const StarRating = ({ rating }: { rating: number }) => {
    return (
        <View style={styles.ratingContainer}>
            {[...Array(5)].map((_, index) => (
                <Star
                    key={index}
                    size={20}
                    color={COLORS.primary}
                    fill={index < Math.floor(rating) ? COLORS.primary : 'transparent'}
                />
            ))}
            <Text style={styles.ratingText}>{rating.toFixed(1)}</Text>
        </View>
    );
};

export const OrderDetailScreen: React.FC = () => {
    const navigation = useNavigation();
    const { colors, isDarkMode } = useTheme();

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity
                    style={styles.backButton}
                    onPress={() => navigation.goBack()}
                    activeOpacity={0.7}
                >
                    <ChevronLeft size={28} color="#fff" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>
                    Order <Text style={styles.headerOrderId}>{MOCK_ORDER.id}</Text>
                </Text>
                <View style={styles.headerSpacer} />
            </View>

            <ScrollView
                style={styles.content}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.contentContainer}
            >
                {/* Customer & Status Card */}
                <View style={styles.section}>
                    <View style={styles.statusRow}>
                        <View style={styles.statusBadge}>
                            <CheckCircle2 size={20} color={COLORS.primary} />
                            <Text style={styles.statusText}>{MOCK_ORDER.status}</Text>
                        </View>
                        <Text style={styles.dateText}>{MOCK_ORDER.date}</Text>
                    </View>

                    <View style={styles.customerRow}>
                        <Image
                            source={{ uri: MOCK_ORDER.customer.avatar }}
                            style={styles.customerAvatar}
                        />
                        <View style={styles.customerInfo}>
                            <Text style={styles.customerName}>{MOCK_ORDER.customer.name}</Text>
                            <Text style={styles.customerType}>
                                {MOCK_ORDER.customer.type} • {MOCK_ORDER.customer.orderCount}th Order
                            </Text>
                        </View>
                        <TouchableOpacity style={styles.chatButton} activeOpacity={0.7}>
                            <MessageCircle size={20} color={COLORS.primary} />
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Order Timeline */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Order Timeline</Text>
                    <View style={styles.timeline}>
                        {MOCK_ORDER.timeline.map((event, index) => (
                            <View key={event.id} style={styles.timelineItem}>
                                <View style={styles.timelineLeft}>
                                    <View style={styles.timelineIcon}>
                                        <TimelineIcon icon={event.icon} />
                                    </View>
                                    {!event.isLast && (
                                        <View style={styles.timelineLine} />
                                    )}
                                </View>
                                <View style={styles.timelineContent}>
                                    <View style={styles.timelineHeader}>
                                        <Text style={styles.timelineTitle}>{event.title}</Text>
                                        <Text style={styles.timelineTime}>{event.time}</Text>
                                    </View>
                                    <Text style={styles.timelineSubtitle}>{event.subtitle}</Text>
                                </View>
                            </View>
                        ))}
                    </View>
                </View>

                {/* Order Summary / Receipt */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Order Summary</Text>
                    <View style={styles.receiptCard}>
                        {/* Items */}
                        <View style={styles.itemsContainer}>
                            {MOCK_ORDER.items.map((item) => (
                                <View key={item.id} style={styles.itemRow}>
                                    <View style={styles.quantityBadge}>
                                        <Text style={styles.quantityText}>{item.quantity}x</Text>
                                    </View>
                                    <View style={styles.itemDetails}>
                                        <Text style={styles.itemName}>{item.name}</Text>
                                        {item.addon && (
                                            <Text style={styles.itemAddon}>{item.addon}</Text>
                                        )}
                                    </View>
                                    <Text style={styles.itemPrice}>{item.price}</Text>
                                </View>
                            ))}
                        </View>

                        {/* Divider */}
                        <View style={styles.divider} />

                        {/* Financials */}
                        <View style={styles.financialsContainer}>
                            <View style={styles.financialRow}>
                                <Text style={styles.financialLabel}>Item Total</Text>
                                <Text style={styles.financialValue}>{MOCK_ORDER.financials.itemTotal}</Text>
                            </View>
                            <View style={styles.financialRow}>
                                <Text style={styles.financialLabel}>Tax</Text>
                                <Text style={styles.financialValue}>{MOCK_ORDER.financials.tax}</Text>
                            </View>
                            <View style={styles.financialRow}>
                                <Text style={styles.financialLabel}>Commission (20%)</Text>
                                <Text style={[styles.financialValue, styles.negativeValue]}>
                                    {MOCK_ORDER.financials.commission}
                                </Text>
                            </View>

                            {/* Divider */}
                            <View style={styles.divider} />

                            {/* Net Payout */}
                            <View style={styles.netPayoutRow}>
                                <Text style={styles.netPayoutLabel}>Net Payout</Text>
                                <Text style={styles.netPayoutValue}>{MOCK_ORDER.financials.netPayout}</Text>
                            </View>
                        </View>
                    </View>
                </View>

                {/* Customer Feedback */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Customer Feedback</Text>
                    <View style={styles.feedbackCard}>
                        <StarRating rating={MOCK_ORDER.feedback.rating} />
                        <Text style={styles.reviewText}>{MOCK_ORDER.feedback.review}</Text>
                    </View>
                </View>

                {/* Bottom Spacer for Fixed Footer */}
                <View style={styles.bottomSpacer} />
            </ScrollView>

            {/* Fixed Footer Actions */}
            <View style={styles.footer}>
                <TouchableOpacity style={styles.reportButton} activeOpacity={0.7}>
                    <AlertTriangle size={20} color="#fff" />
                    <Text style={styles.reportButtonText}>Report Issue</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.reprintButton} activeOpacity={0.7}>
                    <Printer size={20} color="#000" />
                    <Text style={styles.reprintButtonText}>Reprint Invoice</Text>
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
        paddingVertical: 12,
        backgroundColor: `${COLORS.backgroundDark}CC`,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.white10,
    },
    backButton: {
        width: 40,
        height: 40,
        justifyContent: 'center',
        alignItems: 'flex-start',
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#fff',
        letterSpacing: -0.5,
    },
    headerOrderId: {
        color: COLORS.primary,
    },
    headerSpacer: {
        width: 40,
    },
    content: {
        flex: 1,
    },
    contentContainer: {
        paddingBottom: 0,
    },
    section: {
        paddingHorizontal: 16,
        paddingVertical: 24,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.white10,
    },
    statusRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 24,
    },
    statusBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 20,
        backgroundColor: `${COLORS.primary}20`,
        borderWidth: 1,
        borderColor: `${COLORS.primary}30`,
    },
    statusText: {
        fontSize: 14,
        fontWeight: '600',
        color: COLORS.primary,
    },
    dateText: {
        fontSize: 14,
        fontWeight: '500',
        color: COLORS.textSecondary,
    },
    customerRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    customerAvatar: {
        width: 56,
        height: 56,
        borderRadius: 28,
        borderWidth: 1,
        borderColor: COLORS.white10,
    },
    customerInfo: {
        flex: 1,
        marginLeft: 16,
    },
    customerName: {
        fontSize: 20,
        fontWeight: '700',
        color: '#fff',
        marginBottom: 4,
    },
    customerType: {
        fontSize: 14,
        color: COLORS.textSecondary,
    },
    chatButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: COLORS.surfaceLight,
        borderWidth: 1,
        borderColor: COLORS.white10,
        justifyContent: 'center',
        alignItems: 'center',
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#fff',
        marginBottom: 16,
    },
    timeline: {
        gap: 0,
    },
    timelineItem: {
        flexDirection: 'row',
    },
    timelineLeft: {
        width: 32,
        alignItems: 'center',
    },
    timelineIcon: {
        width: 32,
        height: 32,
        justifyContent: 'center',
        alignItems: 'center',
    },
    timelineLine: {
        width: 1,
        flex: 1,
        backgroundColor: COLORS.white20,
        marginVertical: 4,
    },
    timelineContent: {
        flex: 1,
        paddingLeft: 16,
        paddingBottom: 24,
    },
    timelineHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'baseline',
        marginBottom: 2,
    },
    timelineTitle: {
        fontSize: 16,
        fontWeight: '500',
        color: '#fff',
    },
    timelineTime: {
        fontSize: 14,
        color: COLORS.textMuted,
    },
    timelineSubtitle: {
        fontSize: 12,
        color: COLORS.textMuted,
        marginTop: 2,
    },
    receiptCard: {
        backgroundColor: `${COLORS.surfaceLight}80`,
        borderRadius: 12,
        padding: 16,
        borderWidth: 1,
        borderColor: COLORS.white5,
    },
    itemsContainer: {
        gap: 16,
        marginBottom: 24,
    },
    itemRow: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        gap: 12,
    },
    quantityBadge: {
        width: 24,
        height: 24,
        borderRadius: 4,
        backgroundColor: COLORS.white10,
        justifyContent: 'center',
        alignItems: 'center',
    },
    quantityText: {
        fontSize: 12,
        fontWeight: '700',
        color: '#fff',
    },
    itemDetails: {
        flex: 1,
    },
    itemName: {
        fontSize: 16,
        fontWeight: '500',
        color: '#fff',
    },
    itemAddon: {
        fontSize: 14,
        color: COLORS.textSecondary,
        marginTop: 2,
    },
    itemPrice: {
        fontSize: 16,
        fontWeight: '500',
        color: '#fff',
    },
    divider: {
        height: 1,
        backgroundColor: COLORS.white10,
        marginVertical: 16,
    },
    financialsContainer: {
        gap: 8,
    },
    financialRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    financialLabel: {
        fontSize: 14,
        color: COLORS.textSecondary,
    },
    financialValue: {
        fontSize: 14,
        color: '#fff',
    },
    negativeValue: {
        color: COLORS.error,
    },
    netPayoutRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 8,
    },
    netPayoutLabel: {
        fontSize: 16,
        fontWeight: '700',
        color: '#fff',
    },
    netPayoutValue: {
        fontSize: 28,
        fontWeight: '700',
        color: COLORS.primary,
        letterSpacing: -0.5,
    },
    feedbackCard: {
        backgroundColor: COLORS.surfaceLight,
        borderRadius: 12,
        padding: 16,
        borderWidth: 1,
        borderColor: COLORS.white5,
        gap: 12,
    },
    ratingContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
    },
    ratingText: {
        fontSize: 14,
        fontWeight: '700',
        color: '#fff',
        marginLeft: 8,
    },
    reviewText: {
        fontSize: 14,
        color: COLORS.textSecondary,
        lineHeight: 20,
    },
    bottomSpacer: {
        height: 100,
    },
    footer: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: `${COLORS.backgroundDark}E6`,
        borderTopWidth: 1,
        borderTopColor: COLORS.white10,
        paddingHorizontal: 16,
        paddingVertical: 12,
        paddingBottom: 24,
        flexDirection: 'row',
        gap: 12,
    },
    reportButton: {
        flex: 1,
        height: 48,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: COLORS.white20,
        backgroundColor: 'transparent',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
    },
    reportButtonText: {
        fontSize: 14,
        fontWeight: '500',
        color: '#fff',
    },
    reprintButton: {
        flex: 1,
        height: 48,
        borderRadius: 8,
        backgroundColor: COLORS.primary,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.15,
        shadowRadius: 15,
        elevation: 4,
    },
    reprintButtonText: {
        fontSize: 14,
        fontWeight: '700',
        color: '#000',
    },
});

export default OrderDetailScreen;
