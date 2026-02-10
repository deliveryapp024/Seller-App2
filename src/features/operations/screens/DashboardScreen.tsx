import React, { useState, useCallback } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    Image,
    RefreshControl,
    Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../../../hooks/useTheme';
import {
    Settings,
    CreditCard,
    ShoppingBag,
    ThumbsUp,
    Timer,
    ChevronRight,
    ChevronDown,
    Zap,
    MapPin,
} from 'lucide-react-native';

const { width } = Dimensions.get('window');

// Design tokens from mockup
const COLORS = {
    primary: '#00e5ff',
    primaryContent: '#000000',
    backgroundDark: '#000000',
    surfaceDark: '#121212',
    success: '#00ff66',
    danger: '#ff3b30',
    warning: '#ff9800',
    gray400: '#9ca3af',
    gray500: '#6b7280',
    white10: 'rgba(255,255,255,0.1)',
    white5: 'rgba(255,255,255,0.05)',
};

// Mock data matching the mockup
const MOCK_OUTLET = {
    name: 'Burger King',
    location: 'Downtown',
    id: '8824',
    logo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAZLBEXsGnaBikVOxDBNFOMoJcAUMq0kWgktnkA-jQ-LO3r4Mq2zwZK_8koI4N15iwLVC09xmsjRfXe_Evy4BH9ouxZQyg1LGqgYeDDigTmyyYa018HbFtq3KaBrRgUyhkbYv1mZqcL1DFcLXC1xWxU9DgMw89FjHp7mbuWfbQqFbYI1FL9kZVzBQGRcjwrM30ETLYQVVxj0NiLN-Fav5PcyUd0s8TrPreSD8WaI0pzhGc0ap5jVIS76WR3ChFuLCn9i6FYP2nriCQ',
};

const MOCK_STATS = {
    netSales: 12450,
    salesChange: '+12%',
    orders: 42,
    activeOrders: 4,
    acceptRate: 98,
    missed: 1,
};

const MOCK_LIVE_ORDERS = [
    {
        id: '#4829',
        type: 'Delivery',
        platform: 'Zomato',
        platformId: '882910',
        timer: '02:14',
        timerUrgent: true,
        items: [
            { qty: 2, name: 'Chicken Biryani Bowl', note: 'Extra Spicy, No Onion', price: 580 },
            { qty: 1, name: 'Coke Zero (300ml)', price: 60 },
        ],
        total: 640,
    },
    {
        id: '#4830',
        type: 'Pick-up',
        platform: 'Swiggy',
        platformId: '992100',
        timer: '00:45',
        timerUrgent: false,
        items: [
            { qty: 1, name: 'Whopper Meal Large', note: 'Fries, Pepsi', price: 329 },
        ],
        total: 329,
    },
    {
        id: '#4831',
        summary: '3 Items • ₹1,205',
        subtext: 'New order just arrived',
        collapsed: true,
    },
];

export const DashboardScreen: React.FC = () => {
    const { colors, isDarkMode } = useTheme();
    const [isOnline, setIsOnline] = useState(true);
    const [rushHour, setRushHour] = useState(false);
    const [refreshing, setRefreshing] = useState(false);

    const onRefresh = useCallback(() => {
        setRefreshing(true);
        setTimeout(() => setRefreshing(false), 1500);
    }, []);

    const bgColor = COLORS.backgroundDark;
    const cardColor = COLORS.surfaceDark;

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: bgColor }]}>
            {/* Header */}
            <View style={[styles.header, { borderBottomColor: COLORS.white5 }]}>
                <View style={styles.headerTop}>
                    <View style={styles.headerLeft}>
                        {/* Outlet Logo with Status Dot */}
                        <View style={styles.logoContainer}>
                            <Image
                                source={{ uri: MOCK_OUTLET.logo }}
                                style={styles.outletLogo}
                            />
                            {isOnline && (
                                <View style={[styles.statusDot, { backgroundColor: COLORS.success }]} />
                            )}
                        </View>
                        <View>
                            <Text style={styles.outletName}>{MOCK_OUTLET.name}</Text>
                            <Text style={styles.outletLocation}>
                                {MOCK_OUTLET.location} • ID: {MOCK_OUTLET.id}
                            </Text>
                        </View>
                    </View>
                    <TouchableOpacity style={[styles.settingsBtn, { backgroundColor: cardColor }]}>
                        <Settings size={20} color={COLORS.gray400} />
                    </TouchableOpacity>
                </View>

                {/* Status & Mode Controls */}
                <View style={styles.controlsRow}>
                    {/* Online/Offline Toggle */}
                    <View style={[styles.togglePill, { backgroundColor: cardColor }]}>
                        <TouchableOpacity
                            style={[
                                styles.toggleOption,
                                isOnline && styles.toggleOptionActive,
                                isOnline && { backgroundColor: 'rgba(0, 255, 102, 0.1)' }
                            ]}
                            onPress={() => setIsOnline(true)}
                        >
                            {isOnline && <View style={styles.pulsingDot} />}
                            <Text style={[
                                styles.toggleText,
                                isOnline && { color: COLORS.success, fontWeight: '700' }
                            ]}>
                                Online
                            </Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={[
                                styles.toggleOption,
                                !isOnline && styles.toggleOptionInactive
                            ]}
                            onPress={() => setIsOnline(false)}
                        >
                            <Text style={[
                                styles.toggleText,
                                !isOnline && { color: '#fff' }
                            ]}>
                                Offline
                            </Text>
                        </TouchableOpacity>
                    </View>

                    {/* Rush Hour Toggle */}
                    <TouchableOpacity
                        style={[
                            styles.rushHourBtn,
                            { backgroundColor: cardColor },
                            rushHour && { borderColor: 'rgba(0, 229, 255, 0.3)', borderWidth: 1 }
                        ]}
                        onPress={() => setRushHour(!rushHour)}
                    >
                        <Zap size={18} color={rushHour ? COLORS.primary : COLORS.gray400} />
                        <Text style={[styles.rushHourText, rushHour && { color: '#fff' }]}>
                            Rush Hour
                        </Text>
                        <View style={[styles.miniSwitch, rushHour && styles.miniSwitchActive]}>
                            <View style={[styles.miniSwitchThumb, rushHour && styles.miniSwitchThumbActive]} />
                        </View>
                    </TouchableOpacity>
                </View>
            </View>

            <ScrollView
                style={styles.content}
                showsVerticalScrollIndicator={false}
                refreshControl={
                    <RefreshControl
                        refreshing={refreshing}
                        onRefresh={onRefresh}
                        tintColor={COLORS.primary}
                    />
                }
            >
                {/* KPI Summary Cards */}
                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.kpiContainer}
                    snapToInterval={156}
                    decelerationRate="fast"
                >
                    {/* Net Sales */}
                    <View style={[styles.kpiCard, { backgroundColor: cardColor }]}>
                        <View style={styles.kpiHeader}>
                            <CreditCard size={16} color={COLORS.gray500} />
                            <Text style={styles.kpiLabel}>NET SALES</Text>
                        </View>
                        <Text style={[styles.kpiValue, { color: COLORS.primary }]}>
                            ₹{MOCK_STATS.netSales.toLocaleString()}
                        </Text>
                        <Text style={styles.kpiSubtext}>{MOCK_STATS.salesChange} vs yesterday</Text>
                    </View>

                    {/* Orders */}
                    <View style={[styles.kpiCard, { backgroundColor: cardColor }]}>
                        <View style={styles.kpiHeader}>
                            <ShoppingBag size={16} color={COLORS.gray500} />
                            <Text style={styles.kpiLabel}>ORDERS</Text>
                        </View>
                        <Text style={styles.kpiValueWhite}>{MOCK_STATS.orders}</Text>
                        <Text style={styles.kpiSubtext}>{MOCK_STATS.activeOrders} active now</Text>
                    </View>

                    {/* Accept Rate */}
                    <View style={[styles.kpiCard, { backgroundColor: cardColor }]}>
                        <View style={styles.kpiHeader}>
                            <ThumbsUp size={16} color={COLORS.gray500} />
                            <Text style={styles.kpiLabel}>ACCEPT RATE</Text>
                        </View>
                        <Text style={styles.kpiValueWhite}>{MOCK_STATS.acceptRate}%</Text>
                        <Text style={[styles.kpiSubtext, { color: COLORS.danger, fontWeight: '500' }]}>
                            {MOCK_STATS.missed} missed
                        </Text>
                    </View>
                </ScrollView>

                {/* Live Orders Section */}
                <View style={styles.section}>
                    <View style={styles.sectionHeader}>
                        <View style={styles.sectionTitleRow}>
                            <Text style={styles.sectionTitle}>Live Orders</Text>
                            <View style={styles.orderCountBadge}>
                                <Text style={styles.orderCountText}>3</Text>
                            </View>
                        </View>
                        <TouchableOpacity>
                            <Text style={styles.viewMapText}>View Map</Text>
                        </TouchableOpacity>
                    </View>

                    {/* Order Cards */}
                    {MOCK_LIVE_ORDERS.map((order, index) => (
                        order.collapsed ? (
                            /* Collapsed Order Card */
                            <TouchableOpacity
                                key={order.id}
                                style={[styles.collapsedCard, { backgroundColor: cardColor }]}
                            >
                                <View style={styles.collapsedLeft}>
                                    <View style={styles.collapsedIdBox}>
                                        <Text style={styles.collapsedId}>{order.id}</Text>
                                    </View>
                                    <View>
                                        <Text style={styles.collapsedSummary}>{order.summary}</Text>
                                        <Text style={styles.collapsedSubtext}>{order.subtext}</Text>
                                    </View>
                                </View>
                                <View style={styles.expandBtn}>
                                    <ChevronDown size={20} color={COLORS.primary} />
                                </View>
                            </TouchableOpacity>
                        ) : (
                            /* Full Order Card */
                            <View
                                key={order.id}
                                style={[
                                    styles.orderCard,
                                    { backgroundColor: cardColor },
                                    { borderLeftColor: order.timerUrgent ? COLORS.primary : COLORS.gray500 }
                                ]}
                            >
                                {/* Order Header */}
                                <View style={styles.orderHeader}>
                                    <View>
                                        <View style={styles.orderIdRow}>
                                            <Text style={styles.orderId}>{order.id}</Text>
                                            <View style={styles.orderTypeBadge}>
                                                <Text style={styles.orderTypeText}>{order.type}</Text>
                                            </View>
                                        </View>
                                        <Text style={styles.orderPlatform}>
                                            {order.platform} • ID: {order.platformId}
                                        </Text>
                                    </View>
                                    <View style={[
                                        styles.timerBadge,
                                        { backgroundColor: order.timerUrgent ? 'rgba(255, 59, 48, 0.1)' : 'rgba(0, 255, 102, 0.1)' }
                                    ]}>
                                        <Timer size={14} color={order.timerUrgent ? COLORS.danger : COLORS.success} />
                                        <Text style={[
                                            styles.timerText,
                                            { color: order.timerUrgent ? COLORS.danger : COLORS.success }
                                        ]}>
                                            {order.timer}
                                        </Text>
                                    </View>
                                </View>

                                {/* Divider */}
                                <View style={styles.divider} />

                                {/* Order Items */}
                                <View style={styles.orderItems}>
                                    {order.items?.map((item, idx) => (
                                        <View key={idx} style={styles.orderItem}>
                                            <View style={styles.qtyBox}>
                                                <Text style={styles.qtyText}>{item.qty}x</Text>
                                            </View>
                                            <View style={styles.itemDetails}>
                                                <Text style={styles.itemName}>{item.name}</Text>
                                                {item.note && (
                                                    <Text style={styles.itemNote}>{item.note}</Text>
                                                )}
                                            </View>
                                            <Text style={styles.itemPrice}>₹{item.price}</Text>
                                        </View>
                                    ))}
                                </View>

                                {/* Action Row */}
                                <View style={styles.orderAction}>
                                    <View>
                                        <Text style={styles.totalLabel}>TOTAL BILL</Text>
                                        <Text style={styles.totalValue}>₹{order.total}</Text>
                                    </View>
                                    <TouchableOpacity style={styles.acceptBtn}>
                                        <Text style={styles.acceptBtnText}>Accept Order</Text>
                                        <ChevronRight size={18} color="#000" />
                                    </TouchableOpacity>
                                </View>
                            </View>
                        )
                    ))}
                </View>

                <View style={{ height: 100 }} />
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    header: {
        paddingHorizontal: 16,
        paddingTop: 24,
        paddingBottom: 8,
        borderBottomWidth: 1,
    },
    headerTop: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },
    headerLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    logoContainer: {
        position: 'relative',
    },
    outletLogo: {
        width: 40,
        height: 40,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: COLORS.white10,
    },
    statusDot: {
        position: 'absolute',
        bottom: -2,
        right: -2,
        width: 16,
        height: 16,
        borderRadius: 8,
        borderWidth: 2,
        borderColor: COLORS.backgroundDark,
    },
    outletName: {
        color: '#fff',
        fontSize: 18,
        fontWeight: '700',
        lineHeight: 22,
    },
    outletLocation: {
        color: COLORS.gray400,
        fontSize: 12,
        fontWeight: '500',
    },
    settingsBtn: {
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
    },
    controlsRow: {
        flexDirection: 'row',
        gap: 12,
    },
    togglePill: {
        flex: 1,
        height: 48,
        borderRadius: 24,
        flexDirection: 'row',
        padding: 4,
    },
    toggleOption: {
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 24,
        gap: 8,
    },
    toggleOptionActive: {
        // Added dynamically
    },
    toggleOptionInactive: {
        backgroundColor: 'rgba(255,255,255,0.1)',
    },
    pulsingDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: COLORS.success,
    },
    toggleText: {
        fontSize: 14,
        fontWeight: '500',
        color: COLORS.gray500,
    },
    rushHourBtn: {
        height: 48,
        paddingHorizontal: 16,
        borderRadius: 24,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    rushHourText: {
        fontSize: 12,
        fontWeight: '500',
        color: COLORS.gray400,
    },
    miniSwitch: {
        width: 36,
        height: 20,
        borderRadius: 10,
        backgroundColor: COLORS.gray500,
        padding: 2,
    },
    miniSwitchActive: {
        backgroundColor: COLORS.primary,
    },
    miniSwitchThumb: {
        width: 16,
        height: 16,
        borderRadius: 8,
        backgroundColor: '#fff',
    },
    miniSwitchThumbActive: {
        marginLeft: 16,
    },
    content: {
        flex: 1,
        paddingTop: 16,
    },
    kpiContainer: {
        paddingHorizontal: 16,
        gap: 12,
    },
    kpiCard: {
        minWidth: 140,
        padding: 16,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: COLORS.white5,
    },
    kpiHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        marginBottom: 4,
    },
    kpiLabel: {
        fontSize: 10,
        fontWeight: '500',
        color: COLORS.gray400,
        letterSpacing: 1,
    },
    kpiValue: {
        fontSize: 24,
        fontWeight: '700',
        letterSpacing: -0.5,
    },
    kpiValueWhite: {
        fontSize: 24,
        fontWeight: '700',
        color: '#fff',
        letterSpacing: -0.5,
    },
    kpiSubtext: {
        fontSize: 12,
        color: COLORS.gray500,
    },
    section: {
        marginTop: 24,
        paddingHorizontal: 16,
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },
    sectionTitleRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: '#fff',
    },
    orderCountBadge: {
        minWidth: 24,
        height: 24,
        borderRadius: 12,
        backgroundColor: COLORS.primary,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 6,
    },
    orderCountText: {
        fontSize: 12,
        fontWeight: '700',
        color: '#000',
    },
    viewMapText: {
        fontSize: 14,
        fontWeight: '500',
        color: COLORS.primary,
    },
    orderCard: {
        borderRadius: 24,
        padding: 20,
        marginBottom: 16,
        borderLeftWidth: 4,
        overflow: 'hidden',
    },
    orderHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 16,
    },
    orderIdRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    orderId: {
        fontSize: 24,
        fontWeight: '700',
        color: '#fff',
        letterSpacing: -0.5,
    },
    orderTypeBadge: {
        backgroundColor: COLORS.white10,
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderRadius: 4,
    },
    orderTypeText: {
        fontSize: 10,
        fontWeight: '700',
        color: '#d1d5db',
        textTransform: 'uppercase',
    },
    orderPlatform: {
        fontSize: 12,
        color: COLORS.gray400,
        marginTop: 4,
    },
    timerBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 8,
    },
    timerText: {
        fontSize: 14,
        fontWeight: '700',
    },
    divider: {
        height: 1,
        backgroundColor: COLORS.white10,
        marginBottom: 16,
    },
    orderItems: {
        marginBottom: 20,
    },
    orderItem: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        marginBottom: 12,
    },
    qtyBox: {
        width: 24,
        height: 24,
        borderRadius: 4,
        backgroundColor: COLORS.white10,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
        marginTop: 2,
    },
    qtyText: {
        fontSize: 11,
        fontWeight: '700',
        color: '#fff',
    },
    itemDetails: {
        flex: 1,
    },
    itemName: {
        fontSize: 14,
        fontWeight: '500',
        color: '#e5e7eb',
        lineHeight: 18,
    },
    itemNote: {
        fontSize: 12,
        color: COLORS.gray500,
        marginTop: 2,
    },
    itemPrice: {
        fontSize: 14,
        fontWeight: '500',
        color: '#d1d5db',
    },
    orderAction: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    totalLabel: {
        fontSize: 10,
        fontWeight: '700',
        color: COLORS.gray500,
        letterSpacing: 1,
    },
    totalValue: {
        fontSize: 18,
        fontWeight: '700',
        color: '#fff',
    },
    acceptBtn: {
        flex: 1,
        maxWidth: 180,
        height: 48,
        backgroundColor: COLORS.primary,
        borderRadius: 24,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 8,
        marginLeft: 16,
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.4,
        shadowRadius: 20,
        elevation: 8,
    },
    acceptBtnText: {
        fontSize: 16,
        fontWeight: '700',
        color: '#000',
    },
    collapsedCard: {
        borderRadius: 24,
        padding: 16,
        marginBottom: 16,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderWidth: 1,
        borderColor: COLORS.white5,
        opacity: 0.8,
    },
    collapsedLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 16,
    },
    collapsedIdBox: {
        width: 48,
        height: 48,
        borderRadius: 16,
        backgroundColor: COLORS.white5,
        justifyContent: 'center',
        alignItems: 'center',
    },
    collapsedId: {
        fontSize: 14,
        fontWeight: '700',
        color: '#fff',
    },
    collapsedSummary: {
        fontSize: 14,
        fontWeight: '500',
        color: '#fff',
    },
    collapsedSubtext: {
        fontSize: 12,
        color: COLORS.gray500,
    },
    expandBtn: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: 'rgba(0, 229, 255, 0.1)',
        justifyContent: 'center',
        alignItems: 'center',
    },
});

export default DashboardScreen;
