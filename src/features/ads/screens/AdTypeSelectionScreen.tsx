import React, { useState } from 'react';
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
    ChevronLeft,
    Sparkles,
    Zap,
    Settings2,
    CheckCircle2,
    Circle,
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

type CampaignType = 'smart_boost' | 'custom';

export const AdTypeSelectionScreen: React.FC = () => {
    const navigation = useNavigation();
    useTheme();
    const [selectedType, setSelectedType] = useState<CampaignType>('smart_boost');

    const handleContinue = () => {
        navigation.navigate('AdTargetingScreen' as never);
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
                    <ChevronLeft size={24} color={COLORS.textPrimary} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Create Campaign</Text>
                <View style={styles.headerSpacer} />
            </View>

            {/* Progress Indicators */}
            <View style={styles.progressContainer}>
                <View style={[styles.progressDot, styles.progressDotActive]} />
                <View style={styles.progressDot} />
                <View style={styles.progressDot} />
                <View style={styles.progressDot} />
            </View>

            <ScrollView
                style={styles.content}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.contentContainer}
            >
                {/* Headline */}
                <View style={styles.headlineContainer}>
                    <Text style={styles.headline}>Choose campaign type</Text>
                    <Text style={styles.subheadline}>
                        How would you like to promote your restaurant?
                    </Text>
                </View>

                {/* Cards Section */}
                <View style={styles.cardsContainer}>
                    {/* Smart Boost Card (Selected) */}
                    <TouchableOpacity
                        style={[
                            styles.card,
                            styles.cardActive,
                            selectedType === 'smart_boost' && styles.cardSelected,
                        ]}
                        onPress={() => setSelectedType('smart_boost')}
                        activeOpacity={0.9}
                    >
                        {/* Recommended Badge */}
                        <View style={styles.recommendedBadge}>
                            <Text style={styles.recommendedText}>Recommended</Text>
                        </View>

                        <View style={styles.cardHeader}>
                            <View style={styles.iconContainerActive}>
                                <Sparkles size={26} color={COLORS.primary} />
                            </View>
                            <View style={styles.cardTitleContainer}>
                                <Text style={styles.cardTitle}>Smart Boost</Text>
                                <View style={styles.badgeRow}>
                                    <Zap size={16} color={COLORS.primary} fill={COLORS.primary} />
                                    <Text style={styles.badgeText}>3x faster setup</Text>
                                </View>
                            </View>
                        </View>

                        <View style={styles.cardContent}>
                            <Text style={styles.cardDescription}>
                                Let our AI automatically optimize your budget and placements for maximum ROI.
                            </Text>

                            {/* Performance Preview */}
                            <View style={styles.performanceContainer}>
                                <View style={styles.performanceItem}>
                                    <Text style={styles.performanceLabel}>EST. ROI</Text>
                                    <Text style={styles.performanceValuePositive}>+35%</Text>
                                </View>
                                <View style={styles.performanceDivider} />
                                <View style={styles.performanceItem}>
                                    <Text style={styles.performanceLabel}>Reach</Text>
                                    <Text style={styles.performanceValue}>High</Text>
                                </View>
                            </View>
                        </View>

                        {/* Selection Indicator */}
                        <View style={styles.selectionIndicator}>
                            {selectedType === 'smart_boost' ? (
                                <CheckCircle2 size={24} color={COLORS.primary} />
                            ) : (
                                <Circle size={24} color={COLORS.textMuted} />
                            )}
                        </View>
                    </TouchableOpacity>

                    {/* Custom Campaign Card (Unselected) */}
                    <TouchableOpacity
                        style={[
                            styles.card,
                            selectedType === 'custom' && styles.cardSelected,
                        ]}
                        onPress={() => setSelectedType('custom')}
                        activeOpacity={0.9}
                    >
                        <View style={styles.cardHeader}>
                            <View style={styles.iconContainer}>
                                <Settings2 size={24} color={COLORS.textSecondary} />
                            </View>
                            <View style={styles.cardTitleContainer}>
                                <Text style={styles.cardTitle}>Custom Ad</Text>
                            </View>
                        </View>

                        <View style={styles.cardContent}>
                            <Text style={styles.cardDescriptionMuted}>
                                Manually set your keywords, audience targeting, and bidding strategy. Best for experts.
                            </Text>
                        </View>

                        {/* Selection Indicator */}
                        <View style={styles.selectionIndicator}>
                            {selectedType === 'custom' ? (
                                <CheckCircle2 size={24} color={COLORS.primary} />
                            ) : (
                                <Circle size={24} color={COLORS.textMuted} />
                            )}
                        </View>
                    </TouchableOpacity>
                </View>

                {/* Bottom Spacer */}
                <View style={styles.bottomSpacer} />
            </ScrollView>

            {/* Sticky Bottom Bar */}
            <View style={styles.footer}>
                <TouchableOpacity
                    style={styles.continueButton}
                    onPress={handleContinue}
                    activeOpacity={0.8}
                >
                    <Text style={styles.continueButtonText}>
                        Continue with {selectedType === 'smart_boost' ? 'Smart Boost' : 'Custom Ad'}
                    </Text>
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
    headerSpacer: {
        width: 40,
    },
    progressContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 8,
        paddingVertical: 16,
    },
    progressDot: {
        width: 32,
        height: 6,
        borderRadius: 3,
        backgroundColor: '#27272a',
    },
    progressDotActive: {
        backgroundColor: COLORS.primary,
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.6,
        shadowRadius: 8,
        elevation: 4,
    },
    content: {
        flex: 1,
    },
    contentContainer: {
        paddingHorizontal: 24,
        paddingBottom: 120,
    },
    headlineContainer: {
        paddingTop: 16,
        paddingBottom: 24,
    },
    headline: {
        fontSize: 28,
        fontWeight: '700',
        color: COLORS.textPrimary,
        lineHeight: 32,
        marginBottom: 12,
    },
    subheadline: {
        fontSize: 16,
        color: COLORS.textSecondary,
        lineHeight: 22,
    },
    cardsContainer: {
        gap: 24,
    },
    card: {
        backgroundColor: COLORS.cardDark,
        borderRadius: 12,
        padding: 20,
        borderWidth: 1,
        borderColor: COLORS.borderDark,
        position: 'relative',
        overflow: 'hidden',
    },
    cardActive: {
        borderColor: COLORS.primary,
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.15,
        shadowRadius: 15,
        elevation: 4,
    },
    cardSelected: {
        borderColor: COLORS.primary,
        borderWidth: 2,
    },
    recommendedBadge: {
        position: 'absolute',
        top: 0,
        right: 0,
        backgroundColor: COLORS.primary,
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderBottomLeftRadius: 12,
        borderTopRightRadius: 12,
    },
    recommendedText: {
        fontSize: 10,
        fontWeight: '700',
        color: '#000',
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },
    cardHeader: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        gap: 16,
        marginBottom: 12,
        paddingRight: 80,
    },
    iconContainer: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: COLORS.white5,
        justifyContent: 'center',
        alignItems: 'center',
    },
    iconContainerActive: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: `${COLORS.primary}10`,
        borderWidth: 1,
        borderColor: `${COLORS.primary}20`,
        justifyContent: 'center',
        alignItems: 'center',
    },
    cardTitleContainer: {
        flex: 1,
        paddingTop: 4,
    },
    cardTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: COLORS.textPrimary,
        marginBottom: 4,
    },
    badgeRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },
    badgeText: {
        fontSize: 14,
        color: COLORS.primary,
        fontWeight: '500',
    },
    cardContent: {
        gap: 16,
    },
    cardDescription: {
        fontSize: 14,
        color: '#d4d4d8',
        lineHeight: 20,
    },
    cardDescriptionMuted: {
        fontSize: 14,
        color: COLORS.textMuted,
        lineHeight: 20,
    },
    performanceContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingTop: 12,
        borderTopWidth: 1,
        borderTopColor: COLORS.white10,
        gap: 16,
    },
    performanceItem: {
        gap: 2,
    },
    performanceDivider: {
        width: 1,
        height: 32,
        backgroundColor: COLORS.white10,
    },
    performanceLabel: {
        fontSize: 10,
        fontWeight: '700',
        color: COLORS.textMuted,
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },
    performanceValuePositive: {
        fontSize: 16,
        fontWeight: '700',
        color: COLORS.success,
    },
    performanceValue: {
        fontSize: 16,
        fontWeight: '700',
        color: COLORS.textPrimary,
    },
    selectionIndicator: {
        position: 'absolute',
        bottom: 16,
        right: 16,
    },
    bottomSpacer: {
        height: 20,
    },
    footer: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        padding: 24,
        paddingBottom: 32,
        backgroundColor: `${COLORS.backgroundDark}F2`,
    },
    continueButton: {
        backgroundColor: COLORS.primary,
        borderRadius: 8,
        height: 56,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.25,
        shadowRadius: 20,
        elevation: 4,
    },
    continueButtonText: {
        fontSize: 16,
        fontWeight: '700',
        color: '#101818',
    },
});

export default AdTypeSelectionScreen;
