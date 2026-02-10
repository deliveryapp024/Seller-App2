import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    TextInput,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '../../../hooks/useTheme';
import {
    ArrowLeft,
    SlidersHorizontal,
    Search,
    CheckCircle2,
    XCircle,
    RotateCcw,
    Clock,
    UtensilsCrossed,
    Sandwich,
    Pizza,
    ChefHat,
    ChevronRight,
    Receipt,
} from 'lucide-react-native';

// Design tokens from mockup
const COLORS = {
    primary: '#0df2f2',
    backgroundDark: '#000000',
    cardDark: '#121212',
    cardHover: '#1E1E1E',
    textSecondary: '#A1A1AA',
    gray500: '#6b7280',
    gray800: '#1f2937',
    success: '#22c55e',
    error: '#ef4444',
    warning: '#f59e0b',
    white5: 'rgba(255,255,255,0.05)',
    white10: 'rgba(255,255,255,0.1)',
};

// Types
interface Order {
    id: string;
    status: 'delivered' | 'cancelled' | 'refunded';
    customer: string;
    date: string;
    amount: string;
    icon: 'restaurant' | 'fastfood' | 'pizza' | 'dining';
}

type DateFilter = 'today' | 'yesterday' | 'last7days' | 'custom';

// Mock data matching the mockup exactly
const MOCK_ORDERS: Order[] = [
    {
        id: '#ORD-4421',
        status: 'delivered',
        customer: 'Rahul Sharma',
        date: 'Today, 1:45 PM',
        amount: '₹450.00',
        icon: 'restaurant',
    },
    {
        id: '#ORD-8820',
        status: 'cancelled',
        customer: 'Priya M.',
        date: 'Today, 1:30 PM',
        amount: '₹1,200.00',
        icon: 'fastfood',
    },
    {
        id: '#ORD-3392',
        status: 'refunded',
        customer: 'Amit Kumar',
        date: 'Yesterday, 8:15 PM',
        amount: '₹850.00',
        icon: 'pizza',
    },
    {
        id: '#ORD-2101',
        status: 'delivered',
        customer: 'Sarah Jenkins',
        date: 'Yesterday, 6:30 PM',
        amount: '₹325.00',
        icon: 'dining',
    },
];

// Status configuration
const STATUS_CONFIG = {
    delivered: {
        icon: CheckCircle2,
        label: 'Delivered',
        bgColor: 'rgba(34,197,94,0.1)',
        borderColor: 'rgba(34,197,94,0.2)',
        textColor: COLORS.success,
    },
    cancelled: {
        icon: XCircle,
        label: 'Cancelled',
        bgColor: 'rgba(239,68,68,0.1)',
        borderColor: 'rgba(239,68,68,0.2)',
        textColor: COLORS.error,
    },
    refunded: {
        icon: RotateCcw,
        label: 'Refunded',
        bgColor: 'rgba(245,158,11,0.1)',
        borderColor: 'rgba(245,158,11,0.2)',
        textColor: COLORS.warning,
    },
};

// Icon mapping
const getIconComponent = (iconName: string) => {
    switch (iconName) {
        case 'restaurant':
            return UtensilsCrossed;
        case 'fastfood':
            return Sandwich;
        case 'pizza':
            return Pizza;
        case 'dining':
            return ChefHat;
        default:
            return UtensilsCrossed;
    }
};

// Filter orders by date
const filterOrdersByDate = (orders: Order[], filter: DateFilter): Order[] => {
    switch (filter) {
        case 'today':
            return orders.filter(order => order.date.includes('Today'));
        case 'yesterday':
            return orders.filter(order => order.date.includes('Yesterday'));
        case 'last7days':
            return orders;
        case 'custom':
            return orders;
        default:
            return orders;
    }
};

export const OrderHistoryScreen: React.FC = () => {
    const navigation = useNavigation();
    const { colors, isDarkMode } = useTheme();
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedFilter, setSelectedFilter] = useState<DateFilter>('today');

    const dateFilters: { key: DateFilter; label: string }[] = [
        { key: 'today', label: 'Today' },
        { key: 'yesterday', label: 'Yesterday' },
        { key: 'last7days', label: 'Last 7 Days' },
        { key: 'custom', label: 'Custom Range' },
    ];

    const filteredOrders = filterOrdersByDate(MOCK_ORDERS, selectedFilter);

    const renderOrderCard = (order: Order) => {
        const statusConfig = STATUS_CONFIG[order.status];
        const StatusIcon = statusConfig.icon;
        const IconComponent = getIconComponent(order.icon);

        return (
            <TouchableOpacity
                key={order.id}
                style={styles.orderCard}
                activeOpacity={0.8}
            >
                {/* Top Row: ID & Status */}
                <View style={styles.orderHeader}>
                    <Text style={styles.orderId}>{order.id}</Text>
                    <View style={[styles.statusBadge, { backgroundColor: statusConfig.bgColor, borderColor: statusConfig.borderColor }]}>
                        <StatusIcon size={14} color={statusConfig.textColor} />
                        <Text style={[styles.statusText, { color: statusConfig.textColor }]}>
                            {statusConfig.label}
                        </Text>
                    </View>
                </View>

                {/* Middle Row: Customer Info */}
                <View style={styles.customerRow}>
                    <View>
                        <Text style={styles.customerName}>{order.customer}</Text>
                        <View style={styles.dateRow}>
                            <Clock size={14} color={COLORS.textSecondary} />
                            <Text style={styles.dateText}>{order.date}</Text>
                        </View>
                    </View>
                    <View style={styles.iconContainer}>
                        <IconComponent size={20} color={COLORS.gray500} />
                    </View>
                </View>

                {/* Divider */}
                <View style={styles.divider} />

                {/* Bottom Row: Price & Action */}
                <View style={styles.footerRow}>
                    <View>
                        <Text style={styles.totalLabel}>Total Bill</Text>
                        <Text style={styles.totalAmount}>{order.amount}</Text>
                    </View>
                    <TouchableOpacity style={styles.viewDetailsButton} activeOpacity={0.7}>
                        <Text style={styles.viewDetailsText}>View Details</Text>
                        <ChevronRight size={18} color={COLORS.primary} />
                    </TouchableOpacity>
                </View>
            </TouchableOpacity>
        );
    };

    return (
        <SafeAreaView style={styles.container}>
            {/* Sticky Header */}
            <View style={styles.header}>
                <View style={styles.headerRow}>
                    <TouchableOpacity
                        style={styles.iconButton}
                        onPress={() => navigation.goBack()}
                        activeOpacity={0.7}
                    >
                        <ArrowLeft size={24} color="#fff" />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>Order History</Text>
                    <TouchableOpacity style={styles.iconButton} activeOpacity={0.7}>
                        <SlidersHorizontal size={24} color="#fff" />
                    </TouchableOpacity>
                </View>

                {/* Search Bar */}
                <View style={styles.searchContainer}>
                    <View style={styles.searchIcon}>
                        <Search size={20} color={COLORS.gray500} />
                    </View>
                    <TextInput
                        style={styles.searchInput}
                        placeholder="Search by Order ID or Customer Name"
                        placeholderTextColor={COLORS.gray500}
                        value={searchQuery}
                        onChangeText={setSearchQuery}
                    />
                </View>
            </View>

            {/* Date Filter Chips */}
            <View style={styles.filterContainer}>
                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.filterScroll}
                >
                    {dateFilters.map((filter) => (
                        <TouchableOpacity
                            key={filter.key}
                            style={[
                                styles.filterChip,
                                selectedFilter === filter.key && styles.filterChipActive,
                            ]}
                            onPress={() => setSelectedFilter(filter.key)}
                            activeOpacity={0.8}
                        >
                            <Text
                                style={[
                                    styles.filterChipText,
                                    selectedFilter === filter.key && styles.filterChipTextActive,
                                ]}
                            >
                                {filter.label}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </ScrollView>
            </View>

            {/* Order List */}
            <ScrollView
                style={styles.content}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.contentContainer}
            >
                {filteredOrders.map(renderOrderCard)}
                <View style={styles.bottomSpacer} />
            </ScrollView>

            {/* Floating Action Button */}
            <TouchableOpacity
                style={styles.fab}
                onPress={() => navigation.navigate('OrderDetailScreen' as never)}
                activeOpacity={0.8}
            >
                <Receipt size={28} color="#000" />
            </TouchableOpacity>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.backgroundDark,
    },
    header: {
        backgroundColor: `${COLORS.backgroundDark}F2`,
        paddingHorizontal: 16,
        paddingTop: 12,
        paddingBottom: 8,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.gray800,
    },
    headerRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 16,
    },
    iconButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        alignItems: 'center',
        justifyContent: 'center',
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#fff',
        letterSpacing: -0.5,
    },
    searchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.cardDark,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: COLORS.gray800,
        height: 48,
    },
    searchIcon: {
        paddingHorizontal: 12,
    },
    searchInput: {
        flex: 1,
        color: '#fff',
        fontSize: 14,
        paddingVertical: 12,
        paddingRight: 12,
    },
    filterContainer: {
        backgroundColor: `${COLORS.backgroundDark}F2`,
        paddingVertical: 8,
    },
    filterScroll: {
        paddingHorizontal: 16,
        gap: 8,
    },
    filterChip: {
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 20,
        backgroundColor: COLORS.cardDark,
        borderWidth: 1,
        borderColor: COLORS.gray800,
    },
    filterChipActive: {
        backgroundColor: COLORS.primary,
        borderColor: COLORS.primary,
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
    content: {
        flex: 1,
    },
    contentContainer: {
        paddingHorizontal: 16,
        paddingTop: 8,
        gap: 16,
    },
    orderCard: {
        backgroundColor: COLORS.cardDark,
        borderRadius: 16,
        padding: 16,
        borderWidth: 1,
        borderColor: COLORS.gray800,
    },
    orderHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 12,
    },
    orderId: {
        fontFamily: 'monospace',
        fontSize: 14,
        fontWeight: '700',
        color: COLORS.primary,
        letterSpacing: 0.5,
    },
    statusBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 12,
        borderWidth: 1,
    },
    statusText: {
        fontSize: 12,
        fontWeight: '500',
    },
    customerRow: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        justifyContent: 'space-between',
        marginBottom: 12,
    },
    customerName: {
        fontSize: 16,
        fontWeight: '600',
        color: '#fff',
        marginBottom: 4,
    },
    dateRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
    },
    dateText: {
        fontSize: 12,
        color: COLORS.textSecondary,
    },
    iconContainer: {
        width: 40,
        height: 40,
        borderRadius: 8,
        backgroundColor: COLORS.gray800,
        alignItems: 'center',
        justifyContent: 'center',
    },
    divider: {
        height: 1,
        backgroundColor: COLORS.gray800,
        marginBottom: 12,
    },
    footerRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    totalLabel: {
        fontSize: 12,
        color: COLORS.textSecondary,
        marginBottom: 2,
    },
    totalAmount: {
        fontSize: 18,
        fontWeight: '700',
        color: '#fff',
    },
    viewDetailsButton: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 2,
    },
    viewDetailsText: {
        fontSize: 14,
        fontWeight: '500',
        color: COLORS.primary,
    },
    bottomSpacer: {
        height: 100,
    },
    fab: {
        position: 'absolute',
        bottom: 24,
        right: 24,
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: COLORS.primary,
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.5,
        shadowRadius: 14,
        elevation: 8,
    },
});

export default OrderHistoryScreen;
