import React, { useState, useCallback, useRef } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    Image,
    Animated,
    PanResponder,
    Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../../../hooks/useTheme';
import {
    PauseCircle,
    AlertTriangle,
    FileEdit,
    ChevronRight,
    History,
} from 'lucide-react-native';

const { width } = Dimensions.get('window');

// Design tokens from mockup
const COLORS = {
    primary: '#00e5ff',
    backgroundDark: '#000000',
    cardDark: '#121212',
    actionGreen: '#00C853',
    warning: '#ff9800',
    danger: '#f44336',
    yellow500: '#eab308',
    gray300: '#d1d5db',
    gray400: '#9ca3af',
    gray500: '#6b7280',
    gray700: '#374151',
    gray800: '#1f2937',
    white5: 'rgba(255,255,255,0.05)',
    white10: 'rgba(255,255,255,0.1)',
};

// Mock data matching the mockup
const MOCK_ORDERS = {
    preparing: [
        {
            id: '#4922',
            type: 'Takeaway',
            itemCount: 3,
            timeAgo: 'Just now',
            timerMinutes: 4,
            timerPercent: 75,
            timerColor: COLORS.primary,
            warning: { type: 'allergy', text: 'ALLERGY: NO PEANUTS' },
            items: [
                { qty: 1, name: 'Chicken Biryani', note: 'Extra Spicy' },
                { qty: 1, name: 'Butter Naan' },
                { qty: 2, name: 'Coke Zero' },
            ],
            accentColor: COLORS.yellow500,
        },
        {
            id: '#4925',
            type: 'Delivery',
            itemCount: 2,
            timeAgo: '5m ago',
            timerMinutes: 2,
            timerPercent: 25,
            timerColor: COLORS.warning,
            note: 'Note: Cut in halves',
            items: [
                { qty: 1, name: 'Paneer Tikka Masala' },
                { qty: 2, name: 'Garlic Naan' },
            ],
            accentColor: COLORS.gray700,
        },
        {
            id: '#4918',
            itemCount: 1,
            timeAgo: '12m ago',
            timerMinutes: -2,
            timerPercent: 10,
            timerColor: COLORS.danger,
            isLate: true,
            items: [
                { qty: 1, name: 'Family Platter (Large)' },
            ],
            accentColor: COLORS.danger,
            swipeProgress: 60,
        },
    ],
    ready: [
        { id: '#4920', items: '2 Items', timeAgo: '1m ago' },
        { id: '#4919', items: '1 Item', timeAgo: '3m ago' },
    ],
    pickedUp: 12,
};

type TabType = 'preparing' | 'ready' | 'pickedUp';

export const OrdersScreen: React.FC = () => {
    const { colors, isDarkMode } = useTheme();
    const [activeTab, setActiveTab] = useState<TabType>('preparing');

    const tabs = [
        { key: 'preparing' as TabType, label: 'Preparing', count: MOCK_ORDERS.preparing.length },
        { key: 'ready' as TabType, label: 'Ready', count: MOCK_ORDERS.ready.length },
        { key: 'pickedUp' as TabType, label: 'Picked Up', count: MOCK_ORDERS.pickedUp },
    ];

    const bgColor = COLORS.backgroundDark;
    const cardColor = COLORS.cardDark;

    const renderOrderCard = (order: any) => (
        <View
            key={order.id}
            style={[
                styles.orderCard,
                { backgroundColor: cardColor },
            ]}
        >
            {/* Accent Bar */}
            <View style={[styles.accentBar, { backgroundColor: order.accentColor || COLORS.gray700 }]} />

            {/* Header */}
            <View style={styles.orderHeader}>
                <View>
                    <View style={styles.orderIdRow}>
                        <Text style={styles.orderId}>{order.id}</Text>
                        {order.type && (
                            <View style={[
                                styles.typeBadge,
                                order.type === 'Delivery' && { backgroundColor: 'rgba(0, 229, 255, 0.2)' }
                            ]}>
                                <Text style={[
                                    styles.typeText,
                                    order.type === 'Delivery' && { color: COLORS.primary }
                                ]}>
                                    {order.type}
                                </Text>
                            </View>
                        )}
                    </View>
                    <Text style={styles.orderMeta}>
                        {order.itemCount} Items • {order.timeAgo}
                    </Text>
                </View>

                {/* Timer Ring */}
                <View style={styles.timerRingContainer}>
                    <View style={[
                        styles.timerRing,
                        { borderColor: order.timerColor },
                        order.isLate && styles.timerRingPulse
                    ]}>
                        <View style={styles.timerInner}>
                            <Text style={[
                                styles.timerLabel,
                                order.isLate && { color: COLORS.danger }
                            ]}>
                                {order.isLate ? 'LATE' : 'MIN'}
                            </Text>
                            <Text style={[
                                styles.timerValue,
                                order.isLate && { color: COLORS.danger }
                            ]}>
                                {order.timerMinutes < 0 ? order.timerMinutes : `0${order.timerMinutes}`}
                            </Text>
                        </View>
                    </View>
                </View>
            </View>

            {/* Warning Badge */}
            {order.warning && (
                <View style={styles.warningBadge}>
                    <AlertTriangle size={16} color={COLORS.yellow500} />
                    <Text style={styles.warningText}>{order.warning.text}</Text>
                </View>
            )}

            {/* Note Badge */}
            {order.note && (
                <View style={styles.noteBadge}>
                    <FileEdit size={14} color={COLORS.gray500} />
                    <Text style={styles.noteText}>{order.note}</Text>
                </View>
            )}

            {/* Order Items */}
            <View style={styles.itemsList}>
                {order.items.map((item: any, idx: number) => (
                    <View key={idx} style={styles.itemRow}>
                        <View style={styles.qtyBox}>
                            <Text style={styles.qtyText}>{item.qty}x</Text>
                        </View>
                        <View style={styles.itemDetails}>
                            <Text style={styles.itemName}>{item.name}</Text>
                            {item.note && (
                                <Text style={styles.itemNote}>{item.note}</Text>
                            )}
                        </View>
                    </View>
                ))}
            </View>

            {/* Swipe Slider */}
            <View style={styles.swipeContainer}>
                <View style={[
                    styles.swipeTrack,
                    { backgroundColor: order.swipeProgress ? undefined : '#1E1E1E' }
                ]}>
                    {order.swipeProgress && (
                        <View style={[
                            styles.swipeFill,
                            { width: `${order.swipeProgress}%`, backgroundColor: COLORS.actionGreen }
                        ]} />
                    )}
                    <Text style={styles.swipeText}>Swipe to Mark Ready</Text>
                    <View style={[
                        styles.swipeHandle,
                        order.swipeProgress ? {
                            left: `${order.swipeProgress - 10}%`,
                            backgroundColor: '#fff',
                        } : {
                            left: 4,
                            backgroundColor: order.isLate ? COLORS.gray700 : COLORS.actionGreen,
                        }
                    ]}>
                        {order.swipeProgress ? (
                            <Text style={{ color: COLORS.actionGreen, fontWeight: '700' }}>✓</Text>
                        ) : (
                            <ChevronRight size={20} color={order.isLate ? COLORS.gray300 : '#fff'} />
                        )}
                    </View>
                </View>
            </View>
        </View>
    );

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: bgColor }]}>
            {/* Header */}
            <View style={[styles.header, { borderBottomColor: COLORS.white10 }]}>
                <View style={styles.headerTop}>
                    <View>
                        <Text style={styles.title}>Live Orders</Text>
                        <View style={styles.statusRow}>
                            <View style={styles.pulsingDot}>
                                <View style={styles.pulsingDotInner} />
                            </View>
                            <Text style={styles.statusText}>RESTAURANT ONLINE</Text>
                        </View>
                    </View>
                    <View style={styles.headerActions}>
                        <TouchableOpacity style={[styles.iconBtn, { backgroundColor: '#1E1E1E' }]}>
                            <PauseCircle size={20} color={COLORS.gray300} />
                        </TouchableOpacity>
                        <View style={styles.profilePic}>
                            <Image
                                source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAiEqlnvXuNIXLiMHIGslbtBE_E84oZnSn7lKj860N9rounBNk3rLVu7pc-KRR9WSMjJCi5-USAlg1ztvqqmBkJ0pXXKqA_jbZ1jlMQEwHTWX4xVyo-32I2F_BKks7dQ083RL80Kk6Qpe2Wm4Lfrz150TKr2j0m3G1C78zbI_awPSPP6iydn2tRaXVNii6EAK-gInvioPNDO1fUiMtAPdOpq66B0aKf4iIYUh6Frz8Nsvav88_E2aHbw0Fssxkm2gkz3w9w6KGz51U' }}
                                style={styles.profileImage}
                            />
                        </View>
                    </View>
                </View>

                {/* Tabs */}
                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.tabsContainer}
                >
                    {tabs.map((tab) => (
                        <TouchableOpacity
                            key={tab.key}
                            style={[
                                styles.tab,
                                activeTab === tab.key && styles.tabActive
                            ]}
                            onPress={() => setActiveTab(tab.key)}
                        >
                            <Text style={[
                                styles.tabText,
                                activeTab === tab.key && styles.tabTextActive
                            ]}>
                                {tab.label} ({tab.count})
                            </Text>
                        </TouchableOpacity>
                    ))}
                </ScrollView>
            </View>

            {/* Content */}
            <ScrollView
                style={styles.content}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.contentContainer}
            >
                {activeTab === 'preparing' && (
                    <>
                        {MOCK_ORDERS.preparing.map(order => renderOrderCard(order))}
                    </>
                )}

                {activeTab === 'ready' && (
                    <>
                        {MOCK_ORDERS.ready.map((order, idx) => (
                            <View key={order.id} style={[styles.readyCard, { backgroundColor: cardColor }]}>
                                <View style={[styles.accentBar, { backgroundColor: COLORS.actionGreen }]} />
                                <View style={styles.readyContent}>
                                    <Text style={styles.orderId}>{order.id}</Text>
                                    <Text style={styles.orderMeta}>{order.items} • {order.timeAgo}</Text>
                                </View>
                                <View style={styles.readyBadge}>
                                    <Text style={styles.readyBadgeText}>Ready for Pickup</Text>
                                </View>
                            </View>
                        ))}
                    </>
                )}

                {activeTab === 'pickedUp' && (
                    <View style={styles.emptyState}>
                        <History size={48} color={COLORS.gray500} />
                        <Text style={styles.emptyTitle}>12 Orders Picked Up Today</Text>
                        <Text style={styles.emptySubtext}>View order history for details</Text>
                    </View>
                )}

                <View style={{ height: 100 }} />
            </ScrollView>

            {/* FAB */}
            <TouchableOpacity style={styles.fab}>
                <History size={28} color="#000" />
            </TouchableOpacity>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    header: {
        paddingHorizontal: 16,
        paddingTop: 12,
        paddingBottom: 4,
        borderBottomWidth: 1,
    },
    headerTop: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
    },
    title: {
        fontSize: 20,
        fontWeight: '700',
        color: '#fff',
        lineHeight: 24,
    },
    statusRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        marginTop: 4,
    },
    pulsingDot: {
        width: 10,
        height: 10,
        borderRadius: 5,
        backgroundColor: 'rgba(74, 222, 128, 0.5)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    pulsingDotInner: {
        width: 10,
        height: 10,
        borderRadius: 5,
        backgroundColor: '#22c55e',
    },
    statusText: {
        fontSize: 10,
        fontWeight: '500',
        color: COLORS.gray400,
        letterSpacing: 1,
    },
    headerActions: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    iconBtn: {
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
    },
    profilePic: {
        width: 40,
        height: 40,
        borderRadius: 20,
        overflow: 'hidden',
        borderWidth: 2,
        borderColor: 'transparent',
    },
    profileImage: {
        width: '100%',
        height: '100%',
    },
    tabsContainer: {
        flexDirection: 'row',
        gap: 8,
        paddingTop: 16,
        paddingBottom: 4,
    },
    tab: {
        flex: 1,
        minWidth: 100,
        paddingVertical: 10,
        paddingHorizontal: 16,
        borderRadius: 24,
        backgroundColor: '#1E1E1E',
        alignItems: 'center',
    },
    tabActive: {
        backgroundColor: COLORS.primary,
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.4,
        shadowRadius: 15,
        elevation: 8,
    },
    tabText: {
        fontSize: 14,
        fontWeight: '500',
        color: COLORS.gray400,
        textAlign: 'center',
    },
    tabTextActive: {
        color: '#000',
        fontWeight: '700',
    },
    content: {
        flex: 1,
    },
    contentContainer: {
        padding: 16,
    },
    orderCard: {
        borderRadius: 16,
        padding: 20,
        marginBottom: 16,
        position: 'relative',
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: COLORS.white5,
    },
    accentBar: {
        position: 'absolute',
        left: 0,
        top: 0,
        bottom: 0,
        width: 6,
        borderTopLeftRadius: 16,
        borderBottomLeftRadius: 16,
    },
    orderHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 16,
        paddingLeft: 8,
    },
    orderIdRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        marginBottom: 4,
    },
    orderId: {
        fontSize: 24,
        fontWeight: '900',
        color: '#fff',
        letterSpacing: -0.5,
    },
    typeBadge: {
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderRadius: 4,
        backgroundColor: COLORS.gray800,
    },
    typeText: {
        fontSize: 10,
        fontWeight: '700',
        color: COLORS.gray300,
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },
    orderMeta: {
        fontSize: 14,
        fontWeight: '500',
        color: COLORS.gray400,
    },
    timerRingContainer: {
        width: 56,
        height: 56,
    },
    timerRing: {
        width: 56,
        height: 56,
        borderRadius: 28,
        borderWidth: 4,
        justifyContent: 'center',
        alignItems: 'center',
    },
    timerRingPulse: {
        // Would need Animated for actual pulse
    },
    timerInner: {
        alignItems: 'center',
    },
    timerLabel: {
        fontSize: 9,
        fontWeight: '700',
        color: COLORS.gray400,
        lineHeight: 10,
    },
    timerValue: {
        fontSize: 14,
        fontWeight: '700',
        color: '#fff',
        lineHeight: 16,
    },
    warningBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 8,
        backgroundColor: 'rgba(234, 179, 8, 0.1)',
        borderWidth: 1,
        borderColor: 'rgba(234, 179, 8, 0.2)',
        marginBottom: 16,
        marginLeft: 8,
        alignSelf: 'flex-start',
    },
    warningText: {
        fontSize: 11,
        fontWeight: '700',
        color: '#facc15',
        letterSpacing: 0.5,
    },
    noteBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 8,
        backgroundColor: COLORS.white5,
        borderWidth: 1,
        borderColor: COLORS.white10,
        marginBottom: 16,
        marginLeft: 8,
        alignSelf: 'flex-start',
    },
    noteText: {
        fontSize: 12,
        fontWeight: '500',
        color: COLORS.gray300,
    },
    itemsList: {
        marginBottom: 24,
        paddingLeft: 8,
    },
    itemRow: {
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
        color: '#fff',
    },
    itemNote: {
        fontSize: 12,
        color: COLORS.gray500,
        marginTop: 2,
    },
    swipeContainer: {
        height: 56,
    },
    swipeTrack: {
        flex: 1,
        borderRadius: 28,
        justifyContent: 'center',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden',
    },
    swipeFill: {
        position: 'absolute',
        left: 0,
        top: 0,
        bottom: 0,
        borderTopLeftRadius: 28,
        borderBottomLeftRadius: 28,
    },
    swipeText: {
        fontSize: 14,
        fontWeight: '700',
        color: COLORS.gray500,
        zIndex: 10,
    },
    swipeHandle: {
        position: 'absolute',
        top: 4,
        bottom: 4,
        width: 48,
        borderRadius: 24,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
        elevation: 4,
    },
    readyCard: {
        borderRadius: 16,
        padding: 20,
        marginBottom: 12,
        position: 'relative',
        overflow: 'hidden',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    readyContent: {
        paddingLeft: 12,
    },
    readyBadge: {
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 8,
        backgroundColor: 'rgba(0, 200, 83, 0.1)',
    },
    readyBadgeText: {
        fontSize: 12,
        fontWeight: '600',
        color: COLORS.actionGreen,
    },
    emptyState: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: 60,
    },
    emptyTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: '#fff',
        marginTop: 16,
    },
    emptySubtext: {
        fontSize: 14,
        color: COLORS.gray500,
        marginTop: 4,
    },
    fab: {
        position: 'absolute',
        bottom: 24,
        right: 24,
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: COLORS.primary,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.5,
        shadowRadius: 14,
        elevation: 8,
    },
});

export default OrdersScreen;
