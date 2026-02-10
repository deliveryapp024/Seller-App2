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
    ArrowLeft,
    Calendar,
    Wallet,
    MapPin,
    Store,
    CreditCard,
    Info,
    Rocket,
} from 'lucide-react-native';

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
    white10: 'rgba(255,255,255,0.1)',
};

type PaymentMethod = 'payout' | 'card';

export const LaunchAdScreen: React.FC = () => {
    const navigation = useNavigation();
    useTheme();
    const [selectedPayment, setSelectedPayment] = useState<PaymentMethod>('payout');

    const handleLaunch = () => {
        // Handle launch logic
        navigation.navigate('AdSuccessScreen' as never);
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
                    <ArrowLeft size={24} color={COLORS.textPrimary} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Review & Launch</Text>
                <View style={styles.headerSpacer} />
            </View>

            <ScrollView
                style={styles.content}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.contentContainer}
            >
                {/* Ad Summary Section */}
                <View style={styles.summarySection}>
                    <Text style={styles.sectionTitle}>Ad Summary</Text>

                    <View style={styles.summaryCard}>
                        {/* Preview Card */}
                        <View style={styles.previewRow}>
                            <View style={styles.previewInfo}>
                                <Text style={styles.previewLabel}>Campaign Preview</Text>
                                <Text style={styles.previewTitle}>Spicy Burger Promo</Text>
                                <View style={styles.previewMeta}>
                                    <Calendar size={14} color={COLORS.textSecondary} />
                                    <Text style={styles.previewMetaText}>Oct 10 - Oct 17 • 7 Days</Text>
                                </View>
                            </View>
                            <Image
                                source={{ uri: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=200&h=200&fit=crop' }}
                                style={styles.previewImage}
                                resizeMode="cover"
                            />
                        </View>
                        <View style={styles.divider} />
                        {/* Stats Grid */}
                        <View style={styles.statsContainer}>
                            <View style={styles.statRow}>
                                <View style={styles.statLeft}>
                                    <View style={[styles.statIconContainer, styles.statIconBlue]}>
                                        <Wallet size={18} color="#60a5fa" />
                                    </View>
                                    <Text style={styles.statLabel}>Total Budget</Text>
                                </View>
                                <Text style={styles.statValue}>$150.00</Text>
                            </View>
                            <View style={styles.statRow}>
                                <View style={styles.statLeft}>
                                    <View style={[styles.statIconContainer, styles.statIconPurple]}>
                                        <MapPin size={18} color="#c084fc" />
                                    </View>
                                    <Text style={styles.statLabel}>Target</Text>
                                </View>
                                <View style={styles.statRight}>
                                    <Text style={styles.statValue}>5km Radius</Text>
                                    <Text style={styles.statSubtext}>Fast Food Lovers, Gen Z</Text>
                                </View>
                            </View>
                        </View>
                    </View>
                </View>

                {/* Payment Method Section */}
                <View style={styles.paymentSection}>
                    <Text style={styles.sectionTitle}>Payment Method</Text>

                    <View style={styles.paymentOptions}>
                        {/* Payout Option */}
                        <TouchableOpacity
                            style={[
                                styles.paymentCard,
                                selectedPayment === 'payout' && styles.paymentCardSelected,
                            ]}
                            onPress={() => setSelectedPayment('payout')}
                            activeOpacity={0.8}
                        >
                            <View style={styles.paymentLeft}>
                                <View style={styles.paymentIconContainer}>
                                    <Store size={20} color={COLORS.textPrimary} />
                                </View>
                                <View style={styles.paymentInfo}>
                                    <Text style={styles.paymentTitle}>Deduct from Payout</Text>
                                    <Text style={styles.paymentSubtitle}>
                                        Balance: <Text style={styles.balanceText}>$1,240.50</Text>
                                    </Text>
                                </View>
                            </View>
                            <View style={styles.radioContainer}>
                                <View
                                    style={[
                                        styles.radioOuter,
                                        selectedPayment === 'payout' && styles.radioOuterSelected,
                                    ]}
                                >
                                    {selectedPayment === 'payout' && (
                                        <View style={styles.radioInner} />
                                    )}
                                </View>
                            </View>
                        </TouchableOpacity>

                        {/* Card Option */}
                        <TouchableOpacity
                            style={[
                                styles.paymentCard,
                                selectedPayment === 'card' && styles.paymentCardSelected,
                            ]}
                            onPress={() => setSelectedPayment('card')}
                            activeOpacity={0.8}
                        >
                            <View style={styles.paymentLeft}>
                                <View style={styles.paymentIconContainer}>
                                    <CreditCard size={20} color={COLORS.textPrimary} />
                                </View>
                                <View style={styles.paymentInfo}>
                                    <Text style={styles.paymentTitle}>Credit Card</Text>
                                    <Text style={styles.paymentSubtitle}>Visa ending in 4242</Text>
                                </View>
                            </View>
                            <View style={styles.radioContainer}>
                                <View
                                    style={[
                                        styles.radioOuter,
                                        selectedPayment === 'card' && styles.radioOuterSelected,
                                    ]}
                                >
                                    {selectedPayment === 'card' && (
                                        <View style={styles.radioInner} />
                                    )}
                                </View>
                            </View>
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Breakdown */}
                <View style={styles.breakdownSection}>
                    <View style={styles.breakdownRow}>
                        <Text style={styles.breakdownLabel}>Subtotal</Text>
                        <Text style={styles.breakdownValue}>$150.00</Text>
                    </View>
                    <View style={styles.breakdownRow}>
                        <Text style={styles.breakdownLabel}>Taxes (Estimated)</Text>
                        <Text style={styles.breakdownValue}>$12.50</Text>
                    </View>
                    <View style={styles.breakdownDivider} />
                    <View style={styles.breakdownRow}>
                        <Text style={styles.breakdownTotalLabel}>Total Cost</Text>
                        <Text style={styles.breakdownTotalValue}>$162.50</Text>
                    </View>
                </View>
                {/* Bottom Spacer */}
                <View style={styles.bottomSpacer} />
            </ScrollView>
            {/* Fixed Bottom Action Area */}
            <View style={styles.footer}>
                {/* Info Banner */}
                <View style={styles.infoBanner}>
                    <Info size={18} color={COLORS.textMuted} />
                    <Text style={styles.infoText}>
                        Your ad will be reviewed within 24 hours. You won't be charged until the ad goes live.
                    </Text>
                </View>

                {/* Launch Button */}
                <TouchableOpacity
                    style={styles.launchButton}
                    onPress={handleLaunch}
                    activeOpacity={0.8}
                >
                    <Text style={styles.launchButtonText}>Launch Ad Campaign</Text>
                    <Rocket size={20} color="#000" />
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
    },
    backButton: {
        width: 48,
        height: 48,
        borderRadius: 24,
        justifyContent: 'center',
        alignItems: 'center',
    },
    headerTitle: {
        fontSize: 17,
        fontWeight: '700',
        color: COLORS.textPrimary,
        letterSpacing: -0.015,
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
        paddingBottom: 200,
    },
    sectionTitle: {
        fontSize: 22,
        fontWeight: '700',
        color: COLORS.textPrimary,
        marginBottom: 16,
        letterSpacing: -0.5,
    },
    summarySection: {
        marginTop: 16,
        marginBottom: 24,
    },
    summaryCard: {
        backgroundColor: COLORS.cardDark,
        borderRadius: 20,
        padding: 16,
        borderWidth: 1,
        borderColor: COLORS.white5,
    },
    previewRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: 16,
    },
    previewInfo: {
        flex: 2,
        gap: 4,
    },
    previewLabel: {
        fontSize: 11,
        fontWeight: '600',
        color: COLORS.primary,
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },
    previewTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: COLORS.textPrimary,
        lineHeight: 22,
    },
    previewMeta: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        marginTop: 4,
    },
    previewMetaText: {
        fontSize: 13,
        color: COLORS.textSecondary,
    },
    previewImage: {
        width: 80,
        height: 80,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: COLORS.white10,
    },
    divider: {
        height: 1,
        backgroundColor: COLORS.white10,
        marginVertical: 16,
    },
    statsContainer: {
        gap: 12,
    },
    statRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    statLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
    },
    statIconContainer: {
        width: 32,
        height: 32,
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
    },
    statIconBlue: {
        backgroundColor: 'rgba(59,130,246,0.2)',
    },
    statIconPurple: {
        backgroundColor: 'rgba(168,85,247,0.2)',
    },
    statLabel: {
        fontSize: 14,
        color: COLORS.textSecondary,
    },
    statValue: {
        fontSize: 15,
        fontWeight: '500',
        color: COLORS.textPrimary,
    },
    statRight: {
        alignItems: 'flex-end',
        maxWidth: '60%',
    },
    statSubtext: {
        fontSize: 12,
        color: COLORS.textMuted,
        marginTop: 2,
    },
    paymentSection: {
        marginBottom: 24,
    },
    paymentOptions: {
        gap: 12,
    },
    paymentCard: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: COLORS.cardDark,
        borderRadius: 20,
        padding: 16,
        borderWidth: 1,
        borderColor: COLORS.white5,
    },
    paymentCardSelected: {
        borderColor: COLORS.primary,
        borderWidth: 2,
    },
    paymentLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 14,
    },
    paymentIconContainer: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: COLORS.white10,
        justifyContent: 'center',
        alignItems: 'center',
    },
    paymentInfo: {
        gap: 2,
    },
    paymentTitle: {
        fontSize: 14,
        fontWeight: '600',
        color: COLORS.textPrimary,
    },
    paymentSubtitle: {
        fontSize: 12,
        color: COLORS.textSecondary,
    },
    balanceText: {
        color: COLORS.success,
        fontWeight: '700',
    },
    radioContainer: {
        justifyContent: 'center',
        alignItems: 'center',
    },
    radioOuter: {
        width: 24,
        height: 24,
        borderRadius: 12,
        borderWidth: 2,
        borderColor: COLORS.textMuted,
        justifyContent: 'center',
        alignItems: 'center',
    },
    radioOuterSelected: {
        borderColor: COLORS.primary,
        backgroundColor: COLORS.primary,
    },
    radioInner: {
        width: 10,
        height: 10,
        borderRadius: 5,
        backgroundColor: '#000',
    },
    breakdownSection: {
        paddingHorizontal: 8,
        gap: 10,
    },
    breakdownRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    breakdownLabel: {
        fontSize: 14,
        color: COLORS.textSecondary,
    },
    breakdownValue: {
        fontSize: 14,
        color: COLORS.textSecondary,
    },
    breakdownDivider: {
        height: 1,
        backgroundColor: COLORS.white10,
        marginTop: 6,
        marginBottom: 6,
    },
    breakdownTotalLabel: {
        fontSize: 16,
        fontWeight: '700',
        color: COLORS.textPrimary,
    },
    breakdownTotalValue: {
        fontSize: 16,
        fontWeight: '700',
        color: COLORS.primary,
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
    infoBanner: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        gap: 10,
        marginBottom: 16,
        paddingHorizontal: 8,
    },
    infoText: {
        flex: 1,
        fontSize: 12,
        color: COLORS.textMuted,
        lineHeight: 18,
    },
    launchButton: {
        backgroundColor: COLORS.primary,
        borderRadius: 24,
        height: 56,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.4,
        shadowRadius: 20,
        elevation: 4,
    },
    launchButtonText: {
        fontSize: 17,
        fontWeight: '700',
        color: '#000',
    },
});

export default LaunchAdScreen;
