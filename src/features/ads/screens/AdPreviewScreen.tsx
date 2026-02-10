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
    Star,
    TrendingUp,
    Clock,
    Check,
    Users,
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

type TimeSlot = 'breakfast' | 'lunch' | 'dinner';

interface SlotOption {
    id: TimeSlot;
    label: string;
    timeRange: string;
}

const TIME_SLOTS: SlotOption[] = [
    { id: 'breakfast', label: 'Breakfast', timeRange: '07:00 AM - 11:00 AM' },
    { id: 'lunch', label: 'Lunch', timeRange: '11:00 AM - 03:00 PM' },
    { id: 'dinner', label: 'Dinner', timeRange: '05:00 PM - 10:00 PM' },
];

export const AdPreviewScreen: React.FC = () => {
    const navigation = useNavigation();
    useTheme();
    const [selectedSlots, setSelectedSlots] = useState<TimeSlot[]>(['lunch', 'dinner']);

    const toggleSlot = (slotId: TimeSlot) => {
        setSelectedSlots((prev) =>
            prev.includes(slotId)
                ? prev.filter((s) => s !== slotId)
                : [...prev, slotId]
        );
    };

    const handleContinue = () => {
        navigation.navigate('LaunchAdScreen' as never);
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
                <Text style={styles.headerTitle}>Campaign Setup</Text>
                <View style={styles.headerSpacer} />
            </View>

            <ScrollView
                style={styles.content}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.contentContainer}
            >
                {/* Progress Bar */}
                <View style={styles.progressContainer}>
                    <View style={styles.progressHeader}>
                        <Text style={styles.progressLabel}>Step 3 of 4</Text>
                        <Text style={styles.progressPercent}>75%</Text>
                    </View>
                    <View style={styles.progressTrack}>
                        <View style={[styles.progressFill, styles.progressFill75]} />
                    </View>
                </View>

                {/* Ad Preview Section */}
                <View style={styles.previewSection}>
                    <Text style={styles.sectionTitle}>Ad Preview</Text>
                    <Text style={styles.sectionSubtitle}>
                        This is how your listing will appear 1st in search results.
                    </Text>

                    {/* Preview Container */}
                    <View style={styles.previewWindow}>
                        {/* Fake Phone Header */}
                        <View style={styles.previewHeader}>
                            <View style={styles.windowDots}>
                                <View style={[styles.windowDot, styles.dotRed]} />
                                <View style={[styles.windowDot, styles.dotYellow]} />
                                <View style={[styles.windowDot, styles.dotGreen]} />
                            </View>
                            <Text style={styles.windowTitle}>Search Results</Text>
                        </View>

                        {/* The Ad Card */}
                        <View style={styles.adCard}>
                            {/* Image */}
                            <View style={styles.adImageContainer}>
                                <Image
                                    source={{ uri: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop' }}
                                    style={styles.adImage}
                                    resizeMode="cover"
                                />
                                <View style={styles.sponsoredBadge}>
                                    <Text style={styles.sponsoredText}>Sponsored</Text>
                                </View>
                                <View style={styles.deliveryBadge}>
                                    <Clock size={12} color="#fff" />
                                    <Text style={styles.deliveryText}>25-35 min</Text>
                                </View>
                            </View>

                            {/* Content */}
                            <View style={styles.adContent}>
                                <View style={styles.adHeader}>
                                    <Text style={styles.adTitle}>The Burger Joint</Text>
                                    <View style={styles.ratingBadge}>
                                        <Star size={12} color={COLORS.primary} fill={COLORS.primary} />
                                        <Text style={styles.ratingText}>4.8</Text>
                                    </View>
                                </View>
                                <Text style={styles.adSubtitle}>American • Burgers • $$</Text>
                                <View style={styles.promotedBadge}>
                                    <TrendingUp size={14} color={COLORS.primary} />
                                    <Text style={styles.promotedText}>Promoted for Lunch & Dinner</Text>
                                </View>
                            </View>
                        </View>
                    </View>
                </View>
                {/* Slot Selection Section */}
                <View style={styles.slotsSection}>
                    <View style={styles.slotsHeader}>
                        <Text style={styles.slotsTitle}>Select Time Slots</Text>
                        <View style={styles.selectedBadge}>
                            <Text style={styles.selectedBadgeText}>{selectedSlots.length} Selected</Text>
                        </View>
                    </View>

                    <View style={styles.slotsContainer}>
                        {TIME_SLOTS.map((slot) => {
                            const isSelected = selectedSlots.includes(slot.id);
                            return (
                                <TouchableOpacity
                                    key={slot.id}
                                    style={[
                                        styles.slotCard,
                                        isSelected && styles.slotCardSelected,
                                    ]}
                                    onPress={() => toggleSlot(slot.id)}
                                    activeOpacity={0.8}
                                >
                                    <View style={styles.slotInfo}>
                                        <Text
                                            style={[
                                                styles.slotLabel,
                                                isSelected && styles.slotLabelSelected,
                                            ]}
                                        >
                                            {slot.label}
                                        </Text>
                                        <Text
                                            style={[
                                                styles.slotTime,
                                                isSelected && styles.slotTimeSelected,
                                            ]}
                                        >
                                            {slot.timeRange}
                                        </Text>
                                    </View>
                                    <View
                                        style={[
                                            styles.slotCheckbox,
                                            isSelected && styles.slotCheckboxSelected,
                                        ]}
                                    >
                                        {isSelected && (
                                            <Check size={16} color={COLORS.primary} strokeWidth={3} />
                                        )}
                                    </View>
                                </TouchableOpacity>
                            );
                        })}
                    </View>
                </View>
                {/* Budget Estimates */}
                <View style={styles.estimateSection}>
                    <View style={styles.estimateCard}>
                        <View style={styles.estimateIconContainer}>
                            <Users size={20} color={COLORS.textPrimary} />
                        </View>
                        <View style={styles.estimateContent}>
                            <Text style={styles.estimateTitle}>Estimated Reach</Text>
                            <Text style={styles.estimateDescription}>
                                Based on your selection, your ad could be seen by{' '}
                                <Text style={styles.estimateHighlight}>5k - 8k customers</Text>{' '}
                                daily.
                            </Text>
                        </View>
                    </View>
                </View>

                {/* Bottom Spacer */}
                <View style={styles.bottomSpacer} />
            </ScrollView>

            {/* Sticky Footer */}
            <View style={styles.footer}>
                <TouchableOpacity
                    style={styles.continueButton}
                    onPress={handleContinue}
                    activeOpacity={0.8}
                >
                    <Text style={styles.continueButtonText}>Set Budget & Duration</Text>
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
        backgroundColor: `${COLORS.backgroundDark}F2`,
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
    content: {
        flex: 1,
    },
    contentContainer: {
        paddingHorizontal: 16,
        paddingBottom: 120,
    },
    progressContainer: {
        marginBottom: 24,
        gap: 8,
    },
    progressHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    progressLabel: {
        fontSize: 12,
        fontWeight: '500',
        color: COLORS.textSecondary,
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },
    progressPercent: {
        fontSize: 12,
        fontWeight: '700',
        color: COLORS.primary,
    },
    progressTrack: {
        height: 6,
        backgroundColor: '#27272a',
        borderRadius: 3,
        overflow: 'hidden',
    },
    progressFill: {
        height: '100%',
        backgroundColor: COLORS.primary,
        borderRadius: 3,
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.5,
        shadowRadius: 8,
        elevation: 2,
    },
    progressFill75: {
        width: '75%',
    },
    dotRed: {
        backgroundColor: '#ef4444',
    },
    dotYellow: {
        backgroundColor: '#eab308',
    },
    dotGreen: {
        backgroundColor: '#22c55e',
    },
    previewSection: {
        marginBottom: 24,
    },
    sectionTitle: {
        fontSize: 24,
        fontWeight: '700',
        color: COLORS.textPrimary,
        marginBottom: 8,
    },
    sectionSubtitle: {
        fontSize: 14,
        color: COLORS.textSecondary,
        marginBottom: 20,
        lineHeight: 20,
    },
    previewWindow: {
        borderRadius: 16,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: COLORS.borderDark,
        backgroundColor: '#111',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 12,
        elevation: 8,
    },
    previewHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 16,
        paddingVertical: 12,
        backgroundColor: '#161616',
        borderBottomWidth: 1,
        borderBottomColor: COLORS.white5,
    },
    windowDots: {
        flexDirection: 'row',
        gap: 6,
        position: 'absolute',
        left: 16,
    },
    windowDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
    },
    windowTitle: {
        fontSize: 10,
        fontWeight: '500',
        color: COLORS.textMuted,
        textTransform: 'uppercase',
        letterSpacing: 2,
    },
    adCard: {
        backgroundColor: '#1C1C1E',
        margin: 16,
        borderRadius: 12,
        overflow: 'hidden',
    },
    adImageContainer: {
        width: '100%',
        height: 160,
        position: 'relative',
    },
    adImage: {
        width: '100%',
        height: '100%',
    },
    sponsoredBadge: {
        position: 'absolute',
        top: 12,
        left: 12,
        backgroundColor: COLORS.primary,
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
        elevation: 4,
    },
    sponsoredText: {
        fontSize: 10,
        fontWeight: '700',
        color: '#000',
    },
    deliveryBadge: {
        position: 'absolute',
        bottom: 12,
        right: 12,
        backgroundColor: 'rgba(0,0,0,0.6)',
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 8,
    },
    deliveryText: {
        fontSize: 10,
        fontWeight: '500',
        color: '#fff',
    },
    adContent: {
        padding: 12,
        gap: 4,
    },
    adHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
    },
    adTitle: {
        fontSize: 16,
        fontWeight: '700',
        color: COLORS.textPrimary,
        flex: 1,
    },
    ratingBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 2,
        backgroundColor: COLORS.white10,
        paddingHorizontal: 6,
        paddingVertical: 2,
        borderRadius: 4,
    },
    ratingText: {
        fontSize: 12,
        fontWeight: '700',
        color: COLORS.textPrimary,
    },
    adSubtitle: {
        fontSize: 12,
        color: COLORS.textSecondary,
    },
    promotedBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
        marginTop: 4,
    },
    promotedText: {
        fontSize: 11,
        color: COLORS.primary,
        fontWeight: '500',
    },
    slotsSection: {
        marginBottom: 24,
    },
    slotsHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },
    slotsTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: COLORS.textPrimary,
    },
    selectedBadge: {
        backgroundColor: `${COLORS.primary}10`,
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 12,
    },
    selectedBadgeText: {
        fontSize: 12,
        fontWeight: '500',
        color: COLORS.primary,
    },
    slotsContainer: {
        gap: 12,
    },
    slotCard: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: COLORS.cardDark,
        borderRadius: 12,
        padding: 16,
        borderWidth: 1,
        borderColor: COLORS.borderDark,
    },
    slotCardSelected: {
        backgroundColor: COLORS.primary,
        borderColor: COLORS.primary,
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.15,
        shadowRadius: 15,
        elevation: 4,
    },
    slotInfo: {
        gap: 2,
    },
    slotLabel: {
        fontSize: 16,
        fontWeight: '600',
        color: COLORS.textPrimary,
    },
    slotLabelSelected: {
        color: '#000',
        fontWeight: '700',
    },
    slotTime: {
        fontSize: 12,
        color: COLORS.textSecondary,
    },
    slotTimeSelected: {
        color: 'rgba(0,0,0,0.7)',
        fontWeight: '500',
    },
    slotCheckbox: {
        width: 24,
        height: 24,
        borderRadius: 12,
        borderWidth: 2,
        borderColor: COLORS.textMuted,
        justifyContent: 'center',
        alignItems: 'center',
    },
    slotCheckboxSelected: {
        backgroundColor: '#000',
        borderColor: '#000',
    },
    estimateSection: {
        marginBottom: 16,
    },
    estimateCard: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        gap: 12,
        backgroundColor: COLORS.white5,
        borderRadius: 12,
        padding: 16,
        borderWidth: 1,
        borderColor: COLORS.white5,
    },
    estimateIconContainer: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: COLORS.white10,
        justifyContent: 'center',
        alignItems: 'center',
    },
    estimateContent: {
        flex: 1,
        gap: 4,
    },
    estimateTitle: {
        fontSize: 14,
        fontWeight: '700',
        color: COLORS.textPrimary,
    },
    estimateDescription: {
        fontSize: 12,
        color: COLORS.textSecondary,
        lineHeight: 18,
    },
    estimateHighlight: {
        color: COLORS.primary,
        fontWeight: '700',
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
        backgroundColor: `${COLORS.backgroundDark}CC`,
        borderTopWidth: 1,
        borderTopColor: COLORS.white10,
    },
    continueButton: {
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
    continueButtonText: {
        fontSize: 16,
        fontWeight: '700',
        color: '#000',
    },
});

export default AdPreviewScreen;
