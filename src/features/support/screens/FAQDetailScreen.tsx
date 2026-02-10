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
    Share2,
    AlertTriangle,
    ThumbsUp,
    ThumbsDown,
    Headphones,
} from 'lucide-react-native';

// Design tokens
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

// Mock steps data
const STEPS = [
    {
        number: 1,
        title: 'Navigate to Orders',
        description:
            "Go to the main dashboard and tap on the 'Orders' tab located in the bottom navigation menu.",
    },
    {
        number: 2,
        title: 'Select the Transaction',
        description:
            'Find and select the specific completed order you wish to refund from the list.',
        hasImage: true,
    },
    {
        number: 3,
        title: 'Issue Refund',
        description:
            "Scroll to the bottom of the details page, tap 'Issue Refund', and select a reason from the dropdown menu.",
    },
];

export const FAQDetailScreen: React.FC = () => {
    const navigation = useNavigation();
    const { colors, isDarkMode } = useTheme();
    const [feedback, setFeedback] = useState<'helpful' | 'not-helpful' | null>(
        null
    );

    return (
        <SafeAreaView style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity
                    onPress={() => navigation.goBack()}
                    style={styles.backBtn}
                >
                    <ArrowLeft size={24} color={COLORS.textPrimary} />
                </TouchableOpacity>
                <Text style={styles.title}>Help Center</Text>
                <TouchableOpacity style={styles.shareBtn}>
                    <Share2 size={20} color={COLORS.textPrimary} />
                </TouchableOpacity>
            </View>

            <ScrollView
                style={styles.content}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.contentContainer}
            >
                {/* Article Header */}
                <View style={styles.articleHeader}>
                    <Text style={styles.articleTitle}>
                        How do I refund a customer order?
                    </Text>
                    <View style={styles.articleMeta}>
                        <Text style={styles.articleMetaText}>Updated 2 days ago</Text>
                        <View style={styles.metaDot} />
                        <Text style={styles.articleCategory}>Order Management</Text>
                    </View>
                </View>

                {/* Intro Text */}
                <Text style={styles.introText}>
                    Refunds can be issued directly from the order details page. Please
                    note that full refunds cannot be reversed once processed. Follow
                    the steps below to complete the action.
                </Text>

                {/* Steps List */}
                <View style={styles.stepsContainer}>
                    {STEPS.map((step) => (
                        <View key={step.number} style={styles.stepItem}>
                            <View style={styles.stepNumber}>
                                <Text style={styles.stepNumberText}>
                                    {step.number}
                                </Text>
                            </View>
                            <View style={styles.stepContent}>
                                <Text style={styles.stepTitle}>{step.title}</Text>
                                <Text style={styles.stepDescription}>
                                    {step.description}
                                </Text>

                                {step.hasImage && (
                                    <View style={styles.imageContainer}>
                                        <View style={styles.imagePlaceholder}>
                                            <View style={styles.imageMockContent}>
                                                <View style={styles.mockHeader} />
                                                <View style={styles.mockImage} />
                                                <View style={styles.mockText1} />
                                                <View style={styles.mockText2} />
                                            </View>
                                        </View>
                                        <Text style={styles.imageCaption}>
                                            Tap the order card to view full details.
                                        </Text>
                                    </View>
                                )}
                            </View>
                        </View>
                    ))}
                </View>

                {/* Warning Callout */}
                <View style={styles.warningCallout}>
                    <AlertTriangle size={20} color={COLORS.amber} />
                    <View style={styles.warningContent}>
                        <Text style={styles.warningTitle}>Important Note</Text>
                        <Text style={styles.warningText}>
                            Funds will return to the customer's bank account within 5-10
                            business days. This action cannot be undone.
                        </Text>
                    </View>
                </View>

                {/* Divider */}
                <View style={styles.divider} />

                {/* Feedback Section */}
                <View style={styles.feedbackSection}>
                    <Text style={styles.feedbackTitle}>Was this article helpful?</Text>
                    <View style={styles.feedbackButtons}>
                        <TouchableOpacity
                            style={[
                                styles.feedbackBtn,
                                feedback === 'helpful' && styles.feedbackBtnActive,
                            ]}
                            onPress={() => setFeedback('helpful')}
                        >
                            <ThumbsUp
                                size={20}
                                color={
                                    feedback === 'helpful'
                                        ? COLORS.primary
                                        : COLORS.textSecondary
                                }
                            />
                            <Text
                                style={[
                                    styles.feedbackBtnText,
                                    feedback === 'helpful' &&
                                        styles.feedbackBtnTextActive,
                                ]}
                            >
                                Yes
                            </Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={[
                                styles.feedbackBtn,
                                feedback === 'not-helpful' &&
                                    styles.feedbackBtnActiveNegative,
                            ]}
                            onPress={() => setFeedback('not-helpful')}
                        >
                            <ThumbsDown
                                size={20}
                                color={
                                    feedback === 'not-helpful'
                                        ? '#f87171'
                                        : COLORS.textSecondary
                                }
                            />
                            <Text
                                style={[
                                    styles.feedbackBtnText,
                                    feedback === 'not-helpful' &&
                                        styles.feedbackBtnTextActiveNegative,
                                ]}
                            >
                                No
                            </Text>
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Escalation Action */}
                <View style={styles.escalationCard}>
                    <Text style={styles.escalationText}>
                        Still need help solving this issue?
                    </Text>
                    <TouchableOpacity style={styles.talkToAgentBtn}>
                        <Headphones size={20} color={COLORS.primary} />
                        <Text style={styles.talkToAgentText}>Talk to an Agent</Text>
                    </TouchableOpacity>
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
        paddingTop: 48,
        paddingBottom: 16,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.borderDark,
    },
    backBtn: {
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
    },
    title: {
        fontSize: 16,
        fontWeight: '600',
        color: COLORS.textPrimary,
        letterSpacing: 0.5,
    },
    shareBtn: {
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
        padding: 20,
    },
    articleHeader: {
        marginBottom: 24,
    },
    articleTitle: {
        fontSize: 28,
        fontWeight: '700',
        color: COLORS.textPrimary,
        lineHeight: 36,
        marginBottom: 12,
    },
    articleMeta: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    articleMetaText: {
        fontSize: 14,
        color: COLORS.textSecondary,
    },
    metaDot: {
        width: 4,
        height: 4,
        borderRadius: 2,
        backgroundColor: COLORS.textMuted,
    },
    articleCategory: {
        fontSize: 14,
        fontWeight: '500',
        color: COLORS.primary,
    },
    introText: {
        fontSize: 16,
        lineHeight: 24,
        color: `${COLORS.textPrimary}CC`,
        marginBottom: 32,
    },
    stepsContainer: {
        gap: 24,
        marginBottom: 32,
    },
    stepItem: {
        flexDirection: 'row',
        gap: 16,
    },
    stepNumber: {
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: COLORS.surfaceDark,
        borderWidth: 1,
        borderColor: COLORS.borderDark,
        justifyContent: 'center',
        alignItems: 'center',
    },
    stepNumberText: {
        fontSize: 14,
        fontWeight: '700',
        color: COLORS.primary,
    },
    stepContent: {
        flex: 1,
        paddingTop: 4,
    },
    stepTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: COLORS.textPrimary,
        marginBottom: 4,
    },
    stepDescription: {
        fontSize: 14,
        lineHeight: 20,
        color: COLORS.textSecondary,
    },
    imageContainer: {
        marginTop: 16,
    },
    imagePlaceholder: {
        width: '100%',
        aspectRatio: 4 / 3,
        backgroundColor: COLORS.surfaceDark,
        borderRadius: 16,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: COLORS.borderDark,
    },
    imageMockContent: {
        flex: 1,
        padding: 16,
        gap: 12,
        opacity: 0.8,
    },
    mockHeader: {
        width: '33%',
        height: 16,
        backgroundColor: COLORS.borderDark,
        borderRadius: 4,
    },
    mockImage: {
        width: '100%',
        height: 128,
        backgroundColor: `${COLORS.borderDark}80`,
        borderRadius: 12,
    },
    mockText1: {
        width: '100%',
        height: 12,
        backgroundColor: `${COLORS.borderDark}50`,
        borderRadius: 4,
    },
    mockText2: {
        width: '66%',
        height: 12,
        backgroundColor: `${COLORS.borderDark}50`,
        borderRadius: 4,
    },
    imageCaption: {
        fontSize: 12,
        color: COLORS.textMuted,
        fontStyle: 'italic',
        marginTop: 8,
    },
    warningCallout: {
        flexDirection: 'row',
        gap: 12,
        backgroundColor: `${COLORS.amber}10`,
        borderRadius: 12,
        padding: 16,
        borderWidth: 1,
        borderColor: `${COLORS.amber}30`,
        marginBottom: 40,
    },
    warningContent: {
        flex: 1,
    },
    warningTitle: {
        fontSize: 14,
        fontWeight: '700',
        color: COLORS.amber,
        marginBottom: 4,
    },
    warningText: {
        fontSize: 14,
        lineHeight: 20,
        color: `${COLORS.amber}CC`,
    },
    divider: {
        height: 1,
        backgroundColor: COLORS.borderDark,
        marginBottom: 32,
    },
    feedbackSection: {
        alignItems: 'center',
        marginBottom: 24,
    },
    feedbackTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: COLORS.textPrimary,
        marginBottom: 16,
    },
    feedbackButtons: {
        flexDirection: 'row',
        gap: 16,
    },
    feedbackBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 24,
        backgroundColor: COLORS.surfaceDark,
        borderWidth: 1,
        borderColor: COLORS.borderDark,
    },
    feedbackBtnActive: {
        borderColor: COLORS.primary,
    },
    feedbackBtnActiveNegative: {
        borderColor: '#f87171',
    },
    feedbackBtnText: {
        fontSize: 14,
        fontWeight: '500',
        color: COLORS.textSecondary,
    },
    feedbackBtnTextActive: {
        color: COLORS.textPrimary,
    },
    feedbackBtnTextActiveNegative: {
        color: COLORS.textPrimary,
    },
    escalationCard: {
        backgroundColor: COLORS.surfaceDark,
        borderRadius: 16,
        padding: 20,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: COLORS.borderDark,
    },
    escalationText: {
        fontSize: 14,
        color: COLORS.textSecondary,
        marginBottom: 12,
    },
    talkToAgentBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 10,
    },
    talkToAgentText: {
        fontSize: 14,
        fontWeight: '700',
        color: COLORS.primary,
    },
    bottomSpacer: {
        height: 40,
    },
});

export default FAQDetailScreen;
