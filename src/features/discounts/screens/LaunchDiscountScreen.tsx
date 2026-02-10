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
    Verified,
    TrendingUp,
    Calendar,
    Users,
    UtensilsCrossed,
    Ticket,
    Rocket,
} from 'lucide-react-native';

// Design tokens - Using #00e5ff as specified
const COLORS = {
    primary: '#00e5ff',
    backgroundDark: '#000000',
    surfaceDark: '#121212',
    surfaceDarker: '#0a0a0a',
    borderDark: '#2A2A2A',
    textPrimary: '#ffffff',
    textSecondary: '#9ca3af',
    textMuted: '#6b7280',
    success: '#22c55e',
    white5: 'rgba(255,255,255,0.05)',
    white10: 'rgba(255,255,255,0.1)',
};

export const LaunchDiscountScreen: React.FC = () => {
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
                <Text style={styles.headerTitle}>Review Offer</Text>
                <View style={styles.headerSpacer} />
            </View>

            <ScrollView
                style={styles.content}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.contentContainer}
            >
                {/* Offer Summary Card */}
                <View style={styles.offerCard}>
                    <View style={styles.offerDecoration} />
                    
                    <View style={styles.offerContent}>
                        <View style={styles.draftBadge}>
                            <Text style={styles.draftText}>DRAFT</Text>
                        </View>

                        <Text style={styles.offerTitle}>20% OFF</Text>
                        <Text style={styles.offerSubtitle}>On orders above ₹499</Text>

                        <View style={styles.autoAppliedRow}>
                            <Verified size={18} color={COLORS.textMuted} />
                            <Text style={styles.autoAppliedText}>Auto-applied at checkout</Text>
                        </View>
                    </View>
                </View>

                {/* Estimated Impact Section */}
                <View style={styles.impactSection}>
                    <View style={styles.sectionHeader}>
                        <Text style={styles.sectionTitle}>Estimated Impact</Text>
                        <View style={styles.badge}>
                            <Text style={styles.badgeText}>Based on last 30 days</Text>
                        </View>
                    </View>

                    <View style={styles.impactCard}>
                        <View style={styles.impactHeader}>
                            <View style={styles.growthContainer}>
                                <Text style={styles.growthValue}>+15%</Text>
                                <Text style={styles.growthLabel}>Projected Order Growth</Text>
                            </View>
                            <View style={styles.impactBadge}>
                                <TrendingUp size={16} color={COLORS.success} />
                                <Text style={styles.impactBadgeText}>High</Text>
                            </View>
                        </View>

                        {/* Chart Placeholder */}
                        <View style={styles.chartContainer}>
                            <View style={styles.chartLine} />
                            <View style={styles.chartDot} />
                        </View>

                        <View style={styles.chartLabels}>
                            {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Today'].map((day, index) => (
                                <Text key={index} style={styles.chartLabel}>{day}</Text>
                            ))}
                        </View>
                    </View>
                </View>

                {/* Configuration Details */}
                <View style={styles.configSection}>
                    <View style={styles.sectionHeader}>
                        <Text style={styles.sectionTitle}>Configuration</Text>
                        <TouchableOpacity activeOpacity={0.7}>
                            <Text style={styles.editLink}>Edit</Text>
                        </TouchableOpacity>
                    </View>

                    <View style={styles.configCard}>
                        <View style={styles.configItem}>
                            <View style={styles.configIcon}>
                                <Calendar size={20} color={COLORS.textSecondary} />
                            </View>
                            <View style={styles.configText}>
                                <Text style={styles.configLabel}>DURATION</Text>
                                <Text style={styles.configValue}>Starts Today, 6:00 PM</Text>
                            </View>
                        </View>

                        <View style={styles.configDivider} />

                        <View style={styles.configItem}>
                            <View style={styles.configIcon}>
                                <Users size={20} color={COLORS.textSecondary} />
                            </View>
                            <View style={styles.configText}>
                                <Text style={styles.configLabel}>AUDIENCE</Text>
                                <Text style={styles.configValue}>All Users</Text>
                            </View>
                        </View>

                        <View style={styles.configDivider} />

                        <View style={styles.configItem}>
                            <View style={styles.configIcon}>
                                <UtensilsCrossed size={20} color={COLORS.textSecondary} />
                            </View>
                            <View style={styles.configText}>
                                <Text style={styles.configLabel}>APPLICABLE ON</Text>
                                <Text style={styles.configValue}>Entire Menu</Text>
                            </View>
                        </View>

                        <View style={styles.configDivider} />

                        <View style={styles.configItem}>
                            <View style={styles.configIcon}>
                                <Ticket size={20} color={COLORS.textSecondary} />
                            </View>
                            <View style={styles.configText}>
                                <Text style={styles.configLabel}>PROMO CODE</Text>
                                <View style={styles.promoRow}>
                                    <Text style={styles.promoCode}>TASTY20</Text>
                                    <View style={styles.autoBadge}>
                                        <Text style={styles.autoText}>AUTO</Text>
                                    </View>
                                </View>
                            </View>
                        </View>
                    </View>
                </View>

                {/* Terms */}
                <View style={styles.termsContainer}>
                    <Text style={styles.termsText}>
                        By launching this offer, you agree to the{' '}
                        <Text style={styles.termsLink}>Partner Promotion Terms</Text>
                        . Discounts are funded by the restaurant.
                    </Text>
                </View>

                {/* Bottom Spacer */}
                <View style={styles.bottomSpacer} />
            </ScrollView>

            {/* Sticky Footer */}
            <View style={styles.footer}>
                <TouchableOpacity style={styles.launchButton} activeOpacity={0.8}>
                    <Rocket size={22} color="#000" />
                    <Text style={styles.launchButtonText}>Launch Offer</Text>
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
        paddingBottom: 16,
        backgroundColor: `${COLORS.backgroundDark}E6`,
    },
    backButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#fff',
        flex: 1,
        textAlign: 'center',
        marginRight: 40,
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
    offerCard: {
        backgroundColor: COLORS.surfaceDark,
        borderRadius: 16,
        overflow: 'hidden',
        marginBottom: 24,
        borderWidth: 1,
        borderColor: COLORS.white5,
    },
    offerDecoration: {
        position: 'absolute',
        top: 0,
        right: 0,
        width: 200,
        height: 200,
        backgroundColor: `${COLORS.primary}10`,
        borderRadius: 100,
        transform: [{ translateX: 50 }, { translateY: -50 }],
    },
    offerContent: {
        padding: 24,
        alignItems: 'center',
    },
    draftBadge: {
        paddingHorizontal: 12,
        paddingVertical: 4,
        borderRadius: 12,
        backgroundColor: `${COLORS.primary}10`,
        borderWidth: 1,
        borderColor: `${COLORS.primary}20`,
        marginBottom: 12,
    },
    draftText: {
        fontSize: 12,
        fontWeight: '700',
        color: COLORS.primary,
        letterSpacing: 0.5,
    },
    offerTitle: {
        fontSize: 42,
        fontWeight: '900',
        color: COLORS.primary,
        letterSpacing: -1,
        textShadowColor: `${COLORS.primary}30`,
        textShadowOffset: { width: 0, height: 0 },
        textShadowRadius: 15,
    },
    offerSubtitle: {
        fontSize: 18,
        fontWeight: '500',
        color: COLORS.textSecondary,
        marginTop: 4,
    },
    autoAppliedRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        marginTop: 20,
    },
    autoAppliedText: {
        fontSize: 14,
        color: COLORS.textMuted,
    },
    impactSection: {
        marginBottom: 24,
    },
    sectionHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 12,
        paddingHorizontal: 4,
    },
    sectionTitle: {
        fontSize: 16,
        fontWeight: '700',
        color: '#fff',
    },
    badge: {
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 12,
        backgroundColor: COLORS.white5,
    },
    badgeText: {
        fontSize: 11,
        color: COLORS.textMuted,
    },
    impactCard: {
        backgroundColor: COLORS.surfaceDark,
        borderRadius: 16,
        padding: 20,
        borderWidth: 1,
        borderColor: COLORS.white5,
    },
    impactHeader: {
        flexDirection: 'row',
        alignItems: 'flex-end',
        justifyContent: 'space-between',
        marginBottom: 20,
    },
    growthContainer: {
        flexDirection: 'row',
        alignItems: 'flex-end',
        gap: 8,
    },
    growthValue: {
        fontSize: 32,
        fontWeight: '700',
        color: '#fff',
    },
    growthLabel: {
        fontSize: 14,
        color: COLORS.textSecondary,
        marginBottom: 4,
    },
    impactBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 12,
        backgroundColor: `${COLORS.success}10`,
    },
    impactBadgeText: {
        fontSize: 14,
        fontWeight: '700',
        color: COLORS.success,
    },
    chartContainer: {
        height: 100,
        position: 'relative',
        marginBottom: 8,
    },
    chartLine: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: 2,
        backgroundColor: `${COLORS.primary}40`,
        borderRadius: 1,
    },
    chartDot: {
        position: 'absolute',
        bottom: 80,
        right: 0,
        width: 12,
        height: 12,
        borderRadius: 6,
        backgroundColor: COLORS.primary,
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.5,
        shadowRadius: 10,
        elevation: 4,
    },
    chartLabels: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    chartLabel: {
        fontSize: 10,
        fontWeight: '500',
        color: COLORS.textMuted,
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },
    configSection: {
        marginBottom: 24,
    },
    editLink: {
        fontSize: 14,
        fontWeight: '500',
        color: COLORS.primary,
    },
    configCard: {
        backgroundColor: COLORS.surfaceDark,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: COLORS.white5,
        overflow: 'hidden',
    },
    configItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 16,
        padding: 16,
    },
    configIcon: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: COLORS.white5,
        justifyContent: 'center',
        alignItems: 'center',
    },
    configText: {
        flex: 1,
    },
    configLabel: {
        fontSize: 11,
        fontWeight: '600',
        color: COLORS.textMuted,
        letterSpacing: 0.5,
        marginBottom: 2,
    },
    configValue: {
        fontSize: 14,
        fontWeight: '500',
        color: '#fff',
    },
    configDivider: {
        height: 1,
        backgroundColor: COLORS.white5,
    },
    promoRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    promoCode: {
        fontSize: 14,
        fontWeight: '700',
        color: '#fff',
        letterSpacing: 1,
    },
    autoBadge: {
        paddingHorizontal: 6,
        paddingVertical: 2,
        borderRadius: 4,
        backgroundColor: COLORS.white10,
    },
    autoText: {
        fontSize: 10,
        fontWeight: '600',
        color: COLORS.textSecondary,
    },
    termsContainer: {
        paddingHorizontal: 24,
        marginBottom: 16,
    },
    termsText: {
        fontSize: 12,
        color: COLORS.textMuted,
        textAlign: 'center',
        lineHeight: 18,
    },
    termsLink: {
        color: COLORS.textSecondary,
        textDecorationLine: 'underline',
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
    launchButton: {
        backgroundColor: COLORS.primary,
        borderRadius: 28,
        height: 56,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.5,
        shadowRadius: 20,
        elevation: 8,
    },
    launchButtonText: {
        fontSize: 18,
        fontWeight: '800',
        color: '#000',
    },
});

export default LaunchDiscountScreen;
