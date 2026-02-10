import React from 'react';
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
    HelpCircle,
    CalendarCheck,
    Download,
    Receipt,
    Clock,
    Check,
} from 'lucide-react-native';

// Design tokens - Using #00e5ff as specified
const COLORS = {
    primary: '#00e5ff',
    backgroundDark: '#000000',
    surfaceDark: '#121212',
    cardDark: '#1A1A1A',
    borderDark: '#2A2A2A',
    amber: '#FFAB00',
    textPrimary: '#ffffff',
    textSecondary: '#9ca3af',
    textMuted: '#6b7280',
    success: '#22c55e',
    white5: 'rgba(255,255,255,0.05)',
    white8: 'rgba(255,255,255,0.08)',
    white10: 'rgba(255,255,255,0.1)',
};

// Mock data
const SETTLEMENTS = [
    { id: '1', period: 'Oct 15 - Oct 21', status: 'Processing', date: 'Processing...', amount: '₹8,200.00', isProcessing: true },
    { id: '2', period: 'Oct 08 - Oct 14', status: 'Settled', date: 'Settled on Oct 16', amount: '₹11,500.00', isSettled: true },
    { id: '3', period: 'Oct 01 - Oct 07', status: 'Settled', date: 'Settled on Oct 09', amount: '₹9,100.00', isSettled: true },
    { id: '4', period: 'Sep 24 - Sep 30', status: 'Settled', date: 'Settled on Oct 02', amount: '₹14,250.00', isSettled: true, isOld: true },
];

export const PayoutsScreen: React.FC = () => {
    const navigation = useNavigation();
    const { colors, isDarkMode } = useTheme();

    return (
        <SafeAreaView style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Finance</Text>
                <TouchableOpacity style={styles.helpButton} activeOpacity={0.7}>
                    <HelpCircle size={24} color={COLORS.textSecondary} />
                </TouchableOpacity>
            </View>

            <ScrollView
                style={styles.content}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.contentContainer}
            >
                {/* Hero Balance Card */}
                <View style={styles.heroContainer}>
                    <View style={styles.heroGlow} />
                    
                    <View style={styles.heroCard}>
                        <Text style={styles.heroLabel}>NEXT ESTIMATED PAYOUT</Text>
                        <Text style={styles.heroAmount}>₹12,450.00</Text>
                        
                        <View style={styles.dueDateBadge}>
                            <CalendarCheck size={16} color={COLORS.success} />
                            <Text style={styles.dueDateText}>Due by Friday, Oct 24</Text>
                        </View>
                    </View>
                </View>

                {/* Quick Actions */}
                <View style={styles.actionsContainer}>
                    <TouchableOpacity style={styles.actionButton} activeOpacity={0.8}>
                        <View style={styles.actionIcon}>
                            <Download size={20} color={COLORS.primary} />
                        </View>
                        <Text style={styles.actionText}>Tax Invoice</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.actionButton} activeOpacity={0.8}>
                        <View style={styles.actionIcon}>
                            <Receipt size={20} color={COLORS.primary} />
                        </View>
                        <Text style={styles.actionText}>View Ledger</Text>
                    </TouchableOpacity>
                </View>

                {/* Recent Settlements */}
                <View style={styles.settlementsSection}>
                    <View style={styles.sectionHeader}>
                        <Text style={styles.sectionTitle}>Recent Settlements</Text>
                        <TouchableOpacity activeOpacity={0.7}>
                            <Text style={styles.viewAllLink}>VIEW ALL</Text>
                        </TouchableOpacity>
                    </View>

                    <View style={styles.settlementsList}>
                        {SETTLEMENTS.map((settlement) => (
                            <TouchableOpacity
                                key={settlement.id}
                                style={[
                                    styles.settlementCard,
                                    settlement.isOld && styles.settlementCardOld,
                                ]}
                                activeOpacity={0.8}
                            >
                                <View style={styles.settlementLeft}>
                                    <View style={[
                                        styles.statusIcon,
                                        settlement.isProcessing && styles.statusIconProcessing,
                                        settlement.isSettled && styles.statusIconSettled,
                                    ]}>
                                        {settlement.isProcessing ? (
                                            <Clock size={20} color={COLORS.amber} />
                                        ) : (
                                            <Check size={20} color={COLORS.success} />
                                        )}
                                    </View>
                                    
                                    <View>
                                        <Text style={styles.settlementPeriod}>{settlement.period}</Text>
                                        <Text style={styles.settlementDate}>{settlement.date}</Text>
                                    </View>
                                </View>

                                <View style={styles.settlementRight}>
                                    <Text style={styles.settlementAmount}>{settlement.amount}</Text>
                                    <View style={[
                                        styles.statusBadge,
                                        settlement.isProcessing && styles.statusBadgeProcessing,
                                        settlement.isSettled && styles.statusBadgeSettled,
                                    ]}>
                                        <Text style={[
                                            styles.statusText,
                                            settlement.isProcessing && styles.statusTextProcessing,
                                            settlement.isSettled && styles.statusTextSettled,
                                        ]}>
                                            {settlement.status}
                                        </Text>
                                    </View>
                                </View>
                            </TouchableOpacity>
                        ))}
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
        paddingTop: 12,
        paddingBottom: 8,
        backgroundColor: `${COLORS.backgroundDark}E6`,
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: '#fff',
    },
    helpButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
    },
    content: {
        flex: 1,
    },
    contentContainer: {
        paddingHorizontal: 16,
        paddingBottom: 40,
    },
    heroContainer: {
        paddingVertical: 16,
        position: 'relative',
    },
    heroGlow: {
        position: 'absolute',
        top: '50%',
        left: '50%',
        width: 192,
        height: 192,
        borderRadius: 96,
        backgroundColor: `${COLORS.primary}20`,
        transform: [{ translateX: -96 }, { translateY: -96 }],
    },
    heroCard: {
        backgroundColor: 'rgba(20,20,20,0.6)',
        borderRadius: 16,
        padding: 24,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: COLORS.white8,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 12,
        elevation: 8,
    },
    heroLabel: {
        fontSize: 12,
        fontWeight: '500',
        color: COLORS.textSecondary,
        letterSpacing: 1,
        marginBottom: 8,
    },
    heroAmount: {
        fontSize: 36,
        fontWeight: '700',
        color: COLORS.primary,
        marginBottom: 12,
    },
    dueDateBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 16,
        backgroundColor: 'rgba(30,30,30,0.8)',
        borderWidth: 1,
        borderColor: COLORS.white5,
    },
    dueDateText: {
        fontSize: 12,
        fontWeight: '500',
        color: COLORS.textSecondary,
    },
    actionsContainer: {
        flexDirection: 'row',
        gap: 12,
        marginBottom: 24,
    },
    actionButton: {
        flex: 1,
        backgroundColor: COLORS.surfaceDark,
        borderRadius: 16,
        padding: 16,
        alignItems: 'center',
        gap: 8,
        borderWidth: 1,
        borderColor: COLORS.white5,
    },
    actionIcon: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: COLORS.cardDark,
        justifyContent: 'center',
        alignItems: 'center',
    },
    actionText: {
        fontSize: 12,
        fontWeight: '600',
        color: COLORS.textSecondary,
    },
    settlementsSection: {
        marginBottom: 16,
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#fff',
    },
    viewAllLink: {
        fontSize: 12,
        fontWeight: '700',
        color: COLORS.primary,
        letterSpacing: 0.5,
    },
    settlementsList: {
        gap: 12,
    },
    settlementCard: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: COLORS.surfaceDark,
        borderRadius: 16,
        padding: 16,
        borderWidth: 1,
        borderColor: COLORS.white5,
    },
    settlementCardOld: {
        opacity: 0.6,
    },
    settlementLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    statusIcon: {
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
    },
    statusIconProcessing: {
        backgroundColor: `${COLORS.amber}10`,
    },
    statusIconSettled: {
        backgroundColor: `${COLORS.success}10`,
    },
    settlementPeriod: {
        fontSize: 14,
        fontWeight: '600',
        color: '#fff',
        marginBottom: 2,
    },
    settlementDate: {
        fontSize: 12,
        color: COLORS.textMuted,
    },
    settlementRight: {
        alignItems: 'flex-end',
        gap: 4,
    },
    settlementAmount: {
        fontSize: 16,
        fontWeight: '700',
        color: '#fff',
    },
    statusBadge: {
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderRadius: 8,
        borderWidth: 1,
    },
    statusBadgeProcessing: {
        backgroundColor: `${COLORS.amber}10`,
        borderColor: `${COLORS.amber}20`,
    },
    statusBadgeSettled: {
        backgroundColor: `${COLORS.success}10`,
        borderColor: `${COLORS.success}20`,
    },
    statusText: {
        fontSize: 10,
        fontWeight: '700',
        letterSpacing: 0.5,
    },
    statusTextProcessing: {
        color: COLORS.amber,
    },
    statusTextSettled: {
        color: COLORS.success,
    },
    bottomSpacer: {
        height: 20,
    },
});

export default PayoutsScreen;
