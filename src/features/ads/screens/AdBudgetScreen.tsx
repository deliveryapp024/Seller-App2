import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    Switch,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '../../../hooks/useTheme';
import {
    ArrowLeft,
    Users,
    ShoppingBag,
    Infinity,
    Calendar,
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

export const AdBudgetScreen: React.FC = () => {
    const navigation = useNavigation();
    useTheme();
    const [dailySpend, setDailySpend] = useState(500);
    const [runContinuously, setRunContinuously] = useState(false);

    const minSpend = 100;
    const maxSpend = 5000;

    const handleSliderChange = (value: number) => {
        setDailySpend(value);
    };

    const handleContinue = () => {
        navigation.navigate('AdPreviewScreen' as never);
    };

    const estimatedMonthly = dailySpend * 30;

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
                <Text style={styles.headerTitle}>Campaign Setup</Text>
                <View style={styles.headerSpacer} />
            </View>

            {/* Page Indicators */}
            <View style={styles.progressContainer}>
                <View style={[styles.progressDot, styles.progressDotSmall]} />
                <View style={[styles.progressDot, styles.progressDotActive]} />
                <View style={[styles.progressDot, styles.progressDotSmall]} />
                <View style={[styles.progressDot, styles.progressDotSmall]} />
            </View>

            <ScrollView
                style={styles.content}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.contentContainer}
            >
                {/* Daily Spend Section */}
                <View style={styles.spendContainer}>
                    <Text style={styles.spendLabel}>Daily Spend</Text>
                    <View style={styles.spendValueRow}>
                        <Text style={styles.spendValue}>₹{dailySpend}</Text>
                        <Text style={styles.spendUnit}>/ day</Text>
                    </View>
                </View>

                {/* Slider */}
                <View style={styles.sliderContainer}>
                    <View style={styles.sliderTrack}>
                        <View
                            style={[
                                styles.sliderFill,
                                { width: `${((dailySpend - minSpend) / (maxSpend - minSpend)) * 100}%` },
                            ]}
                        />
                        <View
                            style={[
                                styles.sliderThumb,
                                { left: `${((dailySpend - minSpend) / (maxSpend - minSpend)) * 100}%` },
                            ]}
                        />
                    </View>
                    <View style={styles.sliderLabels}>
                        <Text style={styles.sliderLabel}>₹{minSpend}</Text>
                        <Text style={styles.sliderLabel}>₹{maxSpend.toLocaleString()}+</Text>
                    </View>

                    {/* Touchable Slider Area */}
                    <TouchableOpacity
                        style={styles.sliderTouchable}
                        activeOpacity={1}
                        onPress={(e) => {
                            // Simple tap to set value
                            const { locationX } = e.nativeEvent;
                            const percentage = Math.max(0, Math.min(1, locationX / 300));
                            const value = Math.round(minSpend + percentage * (maxSpend - minSpend));
                            handleSliderChange(value);
                        }}
                    />
                </View>

                {/* Metrics Cards */}
                <View style={styles.metricsContainer}>
                    <View style={styles.metricCard}>
                        <Users size={24} color={COLORS.primary} />
                        <Text style={styles.metricValue}>2.5k - 3k</Text>
                        <Text style={styles.metricLabel}>Est. Reach</Text>
                    </View>
                    <View style={styles.metricCard}>
                        <ShoppingBag size={24} color={COLORS.primary} />
                        <Text style={styles.metricValue}>40 - 55</Text>
                        <Text style={styles.metricLabel}>Exp. Orders</Text>
                    </View>
                </View>

                {/* Duration Section */}
                <View style={styles.durationSection}>
                    <Text style={styles.durationTitle}>Duration</Text>

                    {/* Toggle Row */}
                    <View style={styles.toggleCard}>
                        <View style={styles.toggleLeft}>
                            <View style={styles.toggleIconContainer}>
                                <Infinity size={18} color={COLORS.textPrimary} />
                            </View>
                            <Text style={styles.toggleText}>Run Continuously</Text>
                        </View>
                        <Switch
                            value={runContinuously}
                            onValueChange={setRunContinuously}
                            trackColor={{ false: '#3f3f46', true: COLORS.primary }}
                            thumbColor="#fff"
                        />
                    </View>

                    {/* Date Selection */}
                    <View style={styles.dateGrid}>
                        <TouchableOpacity style={styles.dateCard} activeOpacity={0.7}>
                            <Text style={styles.dateCardLabel}>Start Date</Text>
                            <View style={styles.dateCardRow}>
                                <Text style={styles.dateCardValue}>Oct 24, 2023</Text>
                                <Calendar size={14} color={COLORS.textMuted} />
                            </View>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={[styles.dateCard, runContinuously && styles.dateCardDisabled]}
                            activeOpacity={0.7}
                            disabled={runContinuously}
                        >
                            <Text style={styles.dateCardLabel}>End Date</Text>
                            <View style={styles.dateCardRow}>
                                <Text style={[styles.dateCardValue, runContinuously && styles.dateCardValueDisabled]}>
                                    {runContinuously ? 'Continuous' : 'Nov 24, 2023'}
                                </Text>
                                <Calendar size={14} color={COLORS.textMuted} />
                            </View>
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Bottom Spacer */}
                <View style={styles.bottomSpacer} />
            </ScrollView>

            {/* Sticky Footer */}
            <View style={styles.footer}>
                <View style={styles.footerContent}>
                    <View style={styles.estimatedRow}>
                        <Text style={styles.estimatedLabel}>Estimated Monthly</Text>
                        <Text style={styles.estimatedValue}>₹{estimatedMonthly.toLocaleString()}</Text>
                    </View>
                    <TouchableOpacity
                        style={styles.nextButton}
                        onPress={handleContinue}
                        activeOpacity={0.8}
                    >
                        <Text style={styles.nextButtonText}>Next Step</Text>
                    </TouchableOpacity>
                </View>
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
        paddingTop: 16,
        paddingBottom: 8,
    },
    backButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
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
        marginRight: 40,
    },
    headerSpacer: {
        width: 40,
    },
    progressContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 6,
        paddingVertical: 16,
    },
    progressDot: {
        height: 6,
        borderRadius: 3,
    },
    progressDotSmall: {
        width: 6,
        backgroundColor: '#27272a',
    },
    progressDotActive: {
        width: 24,
        backgroundColor: COLORS.primary,
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.4,
        shadowRadius: 10,
        elevation: 4,
    },
    content: {
        flex: 1,
    },
    contentContainer: {
        paddingHorizontal: 24,
        paddingBottom: 140,
    },
    spendContainer: {
        alignItems: 'center',
        marginTop: 16,
    },
    spendLabel: {
        fontSize: 13,
        fontWeight: '500',
        color: COLORS.textSecondary,
        textTransform: 'uppercase',
        letterSpacing: 1,
        marginBottom: 8,
    },
    spendValueRow: {
        flexDirection: 'row',
        alignItems: 'baseline',
        gap: 4,
    },
    spendValue: {
        fontSize: 48,
        fontWeight: '700',
        color: COLORS.textPrimary,
        letterSpacing: -1,
    },
    spendUnit: {
        fontSize: 18,
        fontWeight: '500',
        color: COLORS.textMuted,
    },
    sliderContainer: {
        marginTop: 32,
        marginBottom: 24,
        paddingHorizontal: 8,
    },
    sliderTrack: {
        height: 6,
        backgroundColor: '#333',
        borderRadius: 3,
        position: 'relative',
    },
    sliderFill: {
        position: 'absolute',
        left: 0,
        top: 0,
        bottom: 0,
        backgroundColor: COLORS.primary,
        borderRadius: 3,
    },
    sliderThumb: {
        position: 'absolute',
        top: -11,
        width: 28,
        height: 28,
        borderRadius: 14,
        backgroundColor: '#fff',
        marginLeft: -14,
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.5,
        shadowRadius: 8,
        elevation: 4,
    },
    sliderLabels: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 12,
    },
    sliderLabel: {
        fontSize: 12,
        fontWeight: '500',
        color: COLORS.textMuted,
    },
    sliderTouchable: {
        position: 'absolute',
        top: -20,
        left: 0,
        right: 0,
        height: 50,
    },
    metricsContainer: {
        flexDirection: 'row',
        gap: 16,
        marginBottom: 32,
    },
    metricCard: {
        flex: 1,
        backgroundColor: COLORS.cardDark,
        borderRadius: 16,
        padding: 16,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: COLORS.white5,
    },
    metricValue: {
        fontSize: 20,
        fontWeight: '700',
        color: COLORS.primary,
        marginTop: 8,
        marginBottom: 4,
    },
    metricLabel: {
        fontSize: 12,
        fontWeight: '500',
        color: COLORS.textSecondary,
    },
    durationSection: {
        marginBottom: 24,
    },
    durationTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: COLORS.textPrimary,
        marginBottom: 16,
        marginLeft: 4,
    },
    toggleCard: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: COLORS.cardDark,
        borderRadius: 12,
        padding: 16,
        borderWidth: 1,
        borderColor: COLORS.white5,
        marginBottom: 12,
    },
    toggleLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    toggleIconContainer: {
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: COLORS.white10,
        justifyContent: 'center',
        alignItems: 'center',
    },
    toggleText: {
        fontSize: 15,
        fontWeight: '500',
        color: COLORS.textPrimary,
    },
    dateGrid: {
        flexDirection: 'row',
        gap: 12,
    },
    dateCard: {
        flex: 1,
        backgroundColor: COLORS.cardDark,
        borderRadius: 12,
        padding: 12,
        borderWidth: 1,
        borderColor: COLORS.white5,
    },
    dateCardDisabled: {
        opacity: 0.5,
    },
    dateCardLabel: {
        fontSize: 12,
        color: COLORS.textMuted,
        marginBottom: 4,
    },
    dateCardRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    dateCardValue: {
        fontSize: 14,
        fontWeight: '600',
        color: COLORS.textPrimary,
    },
    dateCardValueDisabled: {
        color: COLORS.textMuted,
    },
    bottomSpacer: {
        height: 20,
    },
    footer: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: `${COLORS.backgroundDark}CC`,
        borderTopWidth: 1,
        borderTopColor: COLORS.white10,
        padding: 16,
        paddingBottom: 32,
    },
    footerContent: {
        gap: 16,
    },
    estimatedRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 8,
    },
    estimatedLabel: {
        fontSize: 14,
        fontWeight: '500',
        color: COLORS.textSecondary,
    },
    estimatedValue: {
        fontSize: 18,
        fontWeight: '700',
        color: COLORS.textPrimary,
    },
    nextButton: {
        backgroundColor: COLORS.primary,
        borderRadius: 24,
        height: 56,
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.3,
        shadowRadius: 20,
        elevation: 4,
    },
    nextButtonText: {
        fontSize: 16,
        fontWeight: '700',
        color: '#000',
    },
});

export default AdBudgetScreen;
