import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    TextInput,
    Switch,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '../../../hooks/useTheme';
import {
    ArrowLeft,
    Users,
    CalendarDays,
    Wallet,
    Edit3,
    CalendarX,
    Info,
    ArrowRight,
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

type AudienceType = 'all' | 'new' | 'repeat';

export const AdTargetingScreen: React.FC = () => {
    const navigation = useNavigation();
    useTheme();
    const [selectedAudience, setSelectedAudience] = useState<AudienceType>('all');
    const [runContinuously, setRunContinuously] = useState(true);
    const [dailyBudget, setDailyBudget] = useState('50.00');

    const handleContinue = () => {
        navigation.navigate('AdBudgetScreen' as never);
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
                <Text style={styles.headerTitle}>Targeting</Text>
                <TouchableOpacity style={styles.helpButton}>
                    <Text style={styles.helpText}>Help</Text>
                </TouchableOpacity>
            </View>

            <ScrollView
                style={styles.content}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.contentContainer}
            >
                {/* Header Section */}
                <View style={styles.headlineContainer}>
                    <Text style={styles.headline}>Who & When?</Text>
                    <Text style={styles.subheadline}>
                        Define your audience and campaign duration.
                    </Text>
                </View>

                {/* Audience Section */}
                <View style={styles.section}>
                    <View style={styles.sectionHeader}>
                        <Users size={20} color={COLORS.primary} />
                        <Text style={styles.sectionTitle}>Target Audience</Text>
                    </View>

                    <View style={styles.segmentedControl}>
                        {(['all', 'new', 'repeat'] as AudienceType[]).map((type) => (
                            <TouchableOpacity
                                key={type}
                                style={[
                                    styles.segmentButton,
                                    selectedAudience === type && styles.segmentButtonActive,
                                ]}
                                onPress={() => setSelectedAudience(type)}
                                activeOpacity={0.8}
                            >
                                <Text
                                    style={[
                                        styles.segmentText,
                                        selectedAudience === type && styles.segmentTextActive,
                                    ]}
                                >
                                    {type === 'all' ? 'All' : type === 'new' ? 'New Only' : 'Repeat'}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                </View>

                {/* Schedule Section */}
                <View style={styles.section}>
                    <View style={styles.sectionHeader}>
                        <CalendarDays size={20} color={COLORS.primary} />
                        <Text style={styles.sectionTitle}>Schedule</Text>
                    </View>

                    <View style={styles.scheduleContainer}>
                        {/* Start Date */}
                        <TouchableOpacity style={styles.dateRow} activeOpacity={0.7}>
                            <View>
                                <Text style={styles.dateLabel}>Start Date</Text>
                                <Text style={styles.dateValue}>Today, 10:00 AM</Text>
                            </View>
                            <Edit3 size={20} color={COLORS.textMuted} />
                        </TouchableOpacity>

                        {/* End Date */}
                        <TouchableOpacity
                            style={[styles.dateRow, styles.dateRowDisabled]}
                            activeOpacity={0.7}
                            disabled={runContinuously}
                        >
                            <View>
                                <Text style={styles.dateLabel}>End Date</Text>
                                <Text style={[styles.dateValue, runContinuously && styles.dateValueDisabled]}>
                                    {runContinuously ? 'Select date...' : 'Nov 24, 2023'}
                                </Text>
                            </View>
                            <CalendarX size={20} color={COLORS.textMuted} />
                        </TouchableOpacity>

                        {/* Run Continuously Toggle */}
                        <View style={styles.toggleRow}>
                            <Text style={styles.toggleText}>Run continuously</Text>
                            <Switch
                                value={runContinuously}
                                onValueChange={setRunContinuously}
                                trackColor={{ false: '#3f3f46', true: COLORS.success }}
                                thumbColor="#fff"
                            />
                        </View>
                    </View>
                </View>

                {/* Budget Section */}
                <View style={styles.section}>
                    <View style={styles.sectionHeader}>
                        <Wallet size={20} color={COLORS.primary} />
                        <Text style={styles.sectionTitle}>Daily Budget Cap</Text>
                    </View>

                    <View style={styles.budgetInputContainer}>
                        <Text style={styles.currencySymbol}>$</Text>
                        <TextInput
                            style={styles.budgetInput}
                            value={dailyBudget}
                            onChangeText={setDailyBudget}
                            keyboardType="decimal-pad"
                            placeholder="0.00"
                            placeholderTextColor={COLORS.textMuted}
                        />
                        <View style={styles.currencyBadge}>
                            <Text style={styles.currencyBadgeText}>USD</Text>
                        </View>
                    </View>

                    <View style={styles.infoRow}>
                        <Info size={14} color={COLORS.textMuted} />
                        <Text style={styles.infoText}>
                            Campaign pauses automatically if this daily cap is reached.
                        </Text>
                    </View>
                </View>

                {/* Bottom Spacer */}
                <View style={styles.bottomSpacer} />
            </ScrollView>

            {/* Footer Action */}
            <View style={styles.footer}>
                <TouchableOpacity
                    style={styles.reviewButton}
                    onPress={handleContinue}
                    activeOpacity={0.8}
                >
                    <Text style={styles.reviewButtonText}>Review Campaign</Text>
                    <ArrowRight size={20} color="#000" />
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
    },
    helpButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
    },
    helpText: {
        fontSize: 14,
        fontWeight: '600',
        color: COLORS.primary,
    },
    content: {
        flex: 1,
    },
    contentContainer: {
        paddingHorizontal: 20,
        paddingBottom: 120,
    },
    headlineContainer: {
        paddingTop: 16,
        paddingBottom: 24,
    },
    headline: {
        fontSize: 30,
        fontWeight: '700',
        color: COLORS.textPrimary,
        lineHeight: 34,
        marginBottom: 4,
    },
    subheadline: {
        fontSize: 14,
        color: COLORS.textSecondary,
    },
    section: {
        marginBottom: 32,
    },
    sectionHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        marginBottom: 16,
    },
    sectionTitle: {
        fontSize: 17,
        fontWeight: '600',
        color: COLORS.textPrimary,
    },
    segmentedControl: {
        flexDirection: 'row',
        backgroundColor: COLORS.surfaceDark,
        borderRadius: 10,
        padding: 4,
        borderWidth: 1,
        borderColor: COLORS.white10,
    },
    segmentButton: {
        flex: 1,
        height: 40,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 8,
    },
    segmentButtonActive: {
        backgroundColor: COLORS.success,
        shadowColor: COLORS.success,
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
        elevation: 2,
    },
    segmentText: {
        fontSize: 14,
        fontWeight: '500',
        color: COLORS.textSecondary,
    },
    segmentTextActive: {
        color: '#fff',
        fontWeight: '600',
    },
    scheduleContainer: {
        gap: 12,
    },
    dateRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: COLORS.surfaceDark,
        borderRadius: 12,
        paddingHorizontal: 16,
        paddingVertical: 12,
        borderWidth: 1,
        borderColor: COLORS.white10,
    },
    dateRowDisabled: {
        opacity: 0.5,
    },
    dateLabel: {
        fontSize: 12,
        color: COLORS.textSecondary,
        marginBottom: 2,
    },
    dateValue: {
        fontSize: 15,
        fontWeight: '500',
        color: COLORS.textPrimary,
    },
    dateValueDisabled: {
        color: COLORS.textMuted,
    },
    toggleRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 8,
    },
    toggleText: {
        fontSize: 15,
        fontWeight: '500',
        color: COLORS.textPrimary,
    },
    budgetInputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.surfaceDark,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: COLORS.white10,
        paddingHorizontal: 16,
        height: 64,
    },
    currencySymbol: {
        fontSize: 24,
        fontWeight: '400',
        color: COLORS.textSecondary,
        marginRight: 4,
    },
    budgetInput: {
        flex: 1,
        fontSize: 28,
        fontWeight: '700',
        color: COLORS.textPrimary,
        padding: 0,
    },
    currencyBadge: {
        backgroundColor: `${COLORS.primary}10`,
        borderWidth: 1,
        borderColor: `${COLORS.primary}30`,
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 6,
    },
    currencyBadgeText: {
        fontSize: 11,
        fontWeight: '700',
        color: COLORS.primary,
    },
    infoRow: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        gap: 6,
        marginTop: 12,
    },
    infoText: {
        flex: 1,
        fontSize: 12,
        color: COLORS.textMuted,
        lineHeight: 16,
    },
    bottomSpacer: {
        height: 20,
    },
    footer: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        padding: 20,
        paddingBottom: 32,
        backgroundColor: `${COLORS.backgroundDark}F2`,
    },
    reviewButton: {
        backgroundColor: COLORS.primary,
        borderRadius: 24,
        height: 56,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.3,
        shadowRadius: 20,
        elevation: 4,
    },
    reviewButtonText: {
        fontSize: 17,
        fontWeight: '700',
        color: '#000',
    },
});

export default AdTargetingScreen;
