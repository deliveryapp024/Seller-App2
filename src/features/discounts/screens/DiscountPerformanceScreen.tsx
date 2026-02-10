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
    ArrowLeft,
    CreditCard,
    TrendingUp,
    DollarSign,
} from 'lucide-react-native';

// Design tokens - Using #00e5ff as specified
const COLORS = {
    primary: '#00e5ff',
    backgroundDark: '#000000',
    surfaceDark: '#1A1A1A',
    borderDark: '#2A2A2A',
    textPrimary: '#ffffff',
    textSecondary: '#9ca3af',
    textMuted: '#6b7280',
    success: '#22c55e',
    white5: 'rgba(255,255,255,0.05)',
    white10: 'rgba(255,255,255,0.1)',
};

// Mock data
const KPI_DATA = [
    { label: 'Total Spend', value: '$420.50', icon: CreditCard },
    { label: 'Incr. Orders', value: '+85', icon: TrendingUp },
    { label: 'Revenue from Offers', value: '$2,105', icon: DollarSign },
];

const CHART_DATA = [
    { label: '% Off', value: 78, height: 78 },
    { label: 'BOGO', value: 45, height: 45 },
];

const ACTIVE_OFFERS = [
    { id: '1', name: 'Lunch Special BOGO', redemptions: 124, progress: 70 },
    { id: '2', name: 'Free Delivery > $50', redemptions: 45, progress: 30 },
    { id: '3', name: 'Summer Drinks 20% Off', redemptions: 89, progress: 55 },
];

export const DiscountPerformanceScreen: React.FC = () => {
    const navigation = useNavigation();
    const { colors, isDarkMode } = useTheme();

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
                <Text style={styles.headerTitle}>Discount Performance</Text>
                <View style={styles.headerSpacer} />
            </View>

            <ScrollView
                style={styles.content}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.contentContainer}
            >
                {/* KPI Cards */}
                <View style={styles.kpiContainer}>
                    <View style={styles.kpiRow}>
                        {KPI_DATA.slice(0, 2).map((kpi, index) => {
                            const IconComponent = kpi.icon;
                            return (
                                <View key={index} style={styles.kpiCard}>
                                    <View style={styles.kpiHeader}>
                                        <IconComponent size={20} color={COLORS.primary} />
                                        <Text style={styles.kpiLabel}>{kpi.label}</Text>
                                    </View>
                                    <Text style={styles.kpiValue}>{kpi.value}</Text>
                                </View>
                            );
                        })}
                    </View>
                    <View style={styles.kpiCardFull}>
                        <View style={styles.kpiHeader}>
                            <DollarSign size={20} color={COLORS.primary} />
                            <Text style={styles.kpiLabel}>{KPI_DATA[2].label}</Text>
                        </View>
                        <Text style={styles.kpiValue}>{KPI_DATA[2].value}</Text>
                    </View>
                </View>

                {/* Chart Section */}
                <View style={styles.chartSection}>
                    <View style={styles.chartCard}>
                        <View style={styles.chartHeader}>
                            <View>
                                <Text style={styles.chartTitle}>Conversion by Type</Text>
                                <Text style={styles.chartSubtitle}>Which offers drive more orders?</Text>
                            </View>
                            <View style={styles.timeBadge}>
                                <Text style={styles.timeBadgeText}>Last 30 Days</Text>
                            </View>
                        </View>

                        <View style={styles.chartContainer}>
                            {CHART_DATA.map((item, index) => (
                                <View key={index} style={styles.barColumn}>
                                    <Text style={styles.barValue}>{item.value}%</Text>
                                    <View style={styles.barContainer}>
                                        <View 
                                            style={[
                                                styles.bar, 
                                                { height: `${item.height}%` },
                                                index === 1 && styles.barSecondary
                                            ]} 
                                        />
                                    </View>
                                    <Text style={styles.barLabel}>{item.label}</Text>
                                </View>
                            ))}
                        </View>
                    </View>
                </View>

                {/* Active Offers */}
                <View style={styles.offersSection}>
                    <Text style={styles.sectionTitle}>Active Offers</Text>

                    <View style={styles.offersList}>
                        {ACTIVE_OFFERS.map((offer) => (
                            <View key={offer.id} style={styles.offerCard}>
                                <View style={styles.offerInfo}>
                                    <Text style={styles.offerName}>{offer.name}</Text>
                                    
                                    <View style={styles.offerMeta}>
                                        <View style={styles.activeBadge}>
                                            <View style={styles.activeDot} />
                                            <Text style={styles.activeText}>Active</Text>
                                        </View>
                                        <Text style={styles.redemptions}>{offer.redemptions} Redemptions</Text>
                                    </View>

                                    <View style={styles.progressBar}>
                                        <View style={[styles.progressFill, { width: `${offer.progress}%` }]} />
                                    </View>
                                </View>

                                <TouchableOpacity style={styles.endButton} activeOpacity={0.8}>
                                    <Text style={styles.endButtonText}>End Early</Text>
                                </TouchableOpacity>
                            </View>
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
    backButton: {
        width: 48,
        height: 48,
        borderRadius: 24,
        justifyContent: 'center',
        alignItems: 'center',
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#fff',
        flex: 1,
        textAlign: 'center',
        marginRight: 48,
    },
    headerSpacer: {
        width: 48,
    },
    content: {
        flex: 1,
    },
    contentContainer: {
        paddingHorizontal: 16,
        paddingBottom: 40,
    },
    kpiContainer: {
        marginBottom: 24,
    },
    kpiRow: {
        flexDirection: 'row',
        gap: 12,
        marginBottom: 12,
    },
    kpiCard: {
        flex: 1,
        backgroundColor: COLORS.surfaceDark,
        borderRadius: 16,
        padding: 20,
        borderWidth: 1,
        borderColor: COLORS.white5,
        gap: 8,
    },
    kpiCardFull: {
        backgroundColor: COLORS.surfaceDark,
        borderRadius: 16,
        padding: 20,
        borderWidth: 1,
        borderColor: COLORS.white5,
        gap: 8,
    },
    kpiHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    kpiLabel: {
        fontSize: 14,
        fontWeight: '500',
        color: COLORS.textSecondary,
    },
    kpiValue: {
        fontSize: 28,
        fontWeight: '700',
        color: COLORS.primary,
        textShadowColor: `${COLORS.primary}30`,
        textShadowOffset: { width: 0, height: 0 },
        textShadowRadius: 10,
    },
    chartSection: {
        marginBottom: 24,
    },
    chartCard: {
        backgroundColor: COLORS.surfaceDark,
        borderRadius: 16,
        padding: 24,
        borderWidth: 1,
        borderColor: COLORS.white5,
    },
    chartHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 32,
    },
    chartTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#fff',
        marginBottom: 4,
    },
    chartSubtitle: {
        fontSize: 14,
        color: COLORS.textSecondary,
    },
    timeBadge: {
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 12,
        backgroundColor: COLORS.white5,
    },
    timeBadgeText: {
        fontSize: 12,
        fontWeight: '600',
        color: COLORS.textSecondary,
    },
    chartContainer: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'flex-end',
        height: 220,
        paddingHorizontal: 16,
    },
    barColumn: {
        alignItems: 'center',
        width: '40%',
    },
    barValue: {
        fontSize: 20,
        fontWeight: '700',
        color: '#fff',
        marginBottom: 8,
    },
    barContainer: {
        width: '100%',
        height: 150,
        backgroundColor: COLORS.white5,
        borderRadius: 12,
        overflow: 'hidden',
        justifyContent: 'flex-end',
    },
    bar: {
        width: '100%',
        backgroundColor: COLORS.primary,
        borderRadius: 12,
    },
    barSecondary: {
        backgroundColor: `${COLORS.primary}50`,
    },
    barLabel: {
        fontSize: 14,
        fontWeight: '600',
        color: COLORS.textSecondary,
        marginTop: 12,
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },
    offersSection: {
        marginBottom: 16,
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: '#fff',
        marginBottom: 16,
    },
    offersList: {
        gap: 12,
    },
    offerCard: {
        backgroundColor: COLORS.surfaceDark,
        borderRadius: 16,
        padding: 20,
        borderWidth: 1,
        borderColor: COLORS.white5,
        gap: 16,
    },
    offerInfo: {
        gap: 8,
    },
    offerName: {
        fontSize: 16,
        fontWeight: '700',
        color: '#fff',
    },
    offerMeta: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    activeBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 12,
        backgroundColor: `${COLORS.success}10`,
        borderWidth: 1,
        borderColor: `${COLORS.success}20`,
    },
    activeDot: {
        width: 6,
        height: 6,
        borderRadius: 3,
        backgroundColor: COLORS.success,
        shadowColor: COLORS.success,
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.5,
        shadowRadius: 4,
        elevation: 2,
    },
    activeText: {
        fontSize: 12,
        fontWeight: '600',
        color: COLORS.success,
    },
    redemptions: {
        fontSize: 14,
        fontWeight: '500',
        color: COLORS.textSecondary,
    },
    progressBar: {
        height: 4,
        backgroundColor: COLORS.white5,
        borderRadius: 2,
        marginTop: 4,
        maxWidth: 140,
    },
    progressFill: {
        height: '100%',
        backgroundColor: COLORS.success,
        borderRadius: 2,
    },
    endButton: {
        backgroundColor: COLORS.primary,
        borderRadius: 24,
        height: 40,
        alignItems: 'center',
        justifyContent: 'center',
    },
    endButtonText: {
        fontSize: 14,
        fontWeight: '700',
        color: '#000',
    },
    bottomSpacer: {
        height: 40,
    },
});

export default DiscountPerformanceScreen;
