import React from 'react';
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
    AlertCircle,
    Eye,
    User,
    Receipt,
    ChevronRight,
    RefreshCw,
    Percent,
    Ban,
    Edit3,
    Headset,
} from 'lucide-react-native';

// Design tokens
const COLORS = {
    primary: '#00e5ff',
    success: '#00C853',
    backgroundDark: '#000000',
    surfaceDark: '#121212',
    textPrimary: '#ffffff',
    textSecondary: '#9ca3af',
    textMuted: '#6b7280',
    error: '#ef4444',
    white5: 'rgba(255,255,255,0.05)',
    white10: 'rgba(255,255,255,0.1)',
    white20: 'rgba(255,255,255,0.2)',
};

export const ComplaintDetailScreen: React.FC = () => {
    const navigation = useNavigation();
    const { colors, isDarkMode } = useTheme();

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity
                    style={styles.backButton}
                    onPress={() => navigation.goBack()}
                    activeOpacity={0.7}
                >
                    <ArrowLeft size={24} color="#fff" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>TICKET #99281</Text>
                <View style={styles.headerSpacer} />
            </View>

            <ScrollView
                style={styles.content}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.contentContainer}
            >
                {/* Issue & Headline */}
                <View style={styles.headlineSection}>
                    <View style={styles.priorityRow}>
                        <View style={styles.priorityBadge}>
                            <AlertCircle size={14} color={COLORS.error} />
                            <Text style={styles.priorityText}>High Priority</Text>
                        </View>
                        <Text style={styles.timeAgo}>12 mins ago</Text>
                    </View>
                    <Text style={styles.headline}>Missing Item Reported</Text>
                </View>

                {/* Evidence Card */}
                <TouchableOpacity style={styles.evidenceCard} activeOpacity={0.9}>
                    <View style={styles.expandBadge}>
                        <Eye size={14} color="#fff" />
                        <Text style={styles.expandText}>Tap to expand</Text>
                    </View>
                    <Image
                        source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDun_WQRPxecttbTbwINsT7vpKRU86IS-VvDEK_TaRcNfB83RsxYn4S41MaK_NZhBw-PpnGGQ8FOb7SUvX545iF0Dkbj38TFsQqKU-ShY0ifsyH_pOM5rVgpAxqgba7_Pkofu13dEM762w_w5T_spd8esi9XRDo2jSRZeZJYV2X-68h-aCXWso15gejmN44S3JwDvPwqnONOYSuXfCT5FgVcVToZNambAIN80291ddLzvf0hDzRqDMdo0MAj3-dUgrnTyVfHCfmhwc' }}
                        style={styles.evidenceImage}
                        resizeMode="cover"
                    />
                    <View style={styles.evidenceFooter}>
                        <View style={styles.userIconContainer}>
                            <User size={20} color={COLORS.textSecondary} />
                        </View>
                        <View style={styles.evidenceText}>
                            <Text style={styles.evidenceLabel}>Customer Evidence</Text>
                            <Text style={styles.evidenceQuote}>"I ordered the combo but only got sides."</Text>
                        </View>
                    </View>
                </TouchableOpacity>

                {/* Related Order */}
                <View style={styles.section}>
                    <Text style={styles.sectionLabel}>RELATED ORDER</Text>
                    <View style={styles.orderCard}>
                        <View style={styles.orderIconContainer}>
                            <View style={styles.orderIconBg}>
                                <Receipt size={24} color={COLORS.primary} />
                                <Text style={styles.orderNumber}>#2281</Text>
                            </View>
                        </View>
                        <View style={styles.orderInfo}>
                            <View style={styles.orderHeader}>
                                <Text style={styles.customerName}>Alex M.</Text>
                                <Text style={styles.orderAmount}>$45.20</Text>
                            </View>
                            <Text style={styles.orderItems} numberOfLines={2}>
                                2x Spicy Tuna Roll, 1x Miso Soup, 1x Coke Zero
                            </Text>
                        </View>
                        <TouchableOpacity style={styles.orderArrow} activeOpacity={0.7}>
                            <ChevronRight size={20} color={COLORS.textSecondary} />
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Spacer */}
                <View style={styles.spacer} />

                {/* Resolution Actions */}
                <View style={styles.section}>
                    <Text style={styles.resolutionTitle}>Select Resolution</Text>

                    {/* Full Refund */}
                    <TouchableOpacity style={styles.fullRefundButton} activeOpacity={0.8}>
                        <View style={styles.fullRefundInner}>
                            <View style={styles.refundIconContainer}>
                                <RefreshCw size={20} color="#000" />
                            </View>
                            <View style={styles.refundText}>
                                <Text style={styles.fullRefundTitle}>Full Refund</Text>
                                <Text style={styles.fullRefundSubtitle}>Total amount: $45.20</Text>
                            </View>
                            <ChevronRight size={20} color="#000" />
                        </View>
                    </TouchableOpacity>

                    {/* Partial Refund */}
                    <TouchableOpacity style={styles.partialRefundButton} activeOpacity={0.8}>
                        <View style={styles.refundIconContainerOutline}>
                            <Percent size={20} color={COLORS.primary} />
                        </View>
                        <View style={styles.refundText}>
                            <Text style={styles.partialRefundTitle}>Partial Refund</Text>
                            <Text style={styles.partialRefundSubtitle}>Select specific items</Text>
                        </View>
                    </TouchableOpacity>

                    {/* Reject */}
                    <TouchableOpacity style={styles.rejectButton} activeOpacity={0.8}>
                        <View style={styles.refundIconContainerMuted}>
                            <Ban size={20} color={COLORS.textSecondary} />
                        </View>
                        <View style={styles.refundText}>
                            <Text style={styles.rejectTitle}>Reject Complaint</Text>
                            <Text style={styles.rejectSubtitle}>Provide a reason</Text>
                        </View>
                        <Edit3 size={20} color={COLORS.textMuted} />
                    </TouchableOpacity>
                </View>

                {/* Bottom Spacer */}
                <View style={styles.bottomSpacer} />
            </ScrollView>

            {/* Fixed Footer Support */}
            <View style={styles.footer}>
                <TouchableOpacity style={styles.supportButton} activeOpacity={0.7}>
                    <Headset size={16} color={COLORS.textSecondary} />
                    <Text style={styles.supportText}>Need help? Contact Support</Text>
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
        borderBottomWidth: 1,
        borderBottomColor: COLORS.white5,
    },
    backButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
    },
    headerTitle: {
        fontSize: 14,
        fontWeight: '600',
        color: 'rgba(255,255,255,0.8)',
        letterSpacing: 1,
        textTransform: 'uppercase',
    },
    headerSpacer: {
        width: 40,
    },
    content: {
        flex: 1,
    },
    contentContainer: {
        padding: 20,
        paddingBottom: 100,
    },
    headlineSection: {
        marginBottom: 24,
    },
    priorityRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        marginBottom: 8,
    },
    priorityBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 12,
        backgroundColor: `${COLORS.error}10`,
        borderWidth: 1,
        borderColor: `${COLORS.error}20`,
    },
    priorityText: {
        fontSize: 12,
        fontWeight: '500',
        color: COLORS.error,
    },
    timeAgo: {
        fontSize: 12,
        fontWeight: '500',
        color: COLORS.textMuted,
    },
    headline: {
        fontSize: 32,
        fontWeight: '700',
        color: '#fff',
        lineHeight: 36,
        letterSpacing: -0.5,
    },
    evidenceCard: {
        backgroundColor: COLORS.surfaceDark,
        borderRadius: 24,
        padding: 16,
        borderWidth: 1,
        borderColor: COLORS.white5,
        marginBottom: 24,
        overflow: 'hidden',
    },
    expandBadge: {
        position: 'absolute',
        top: 24,
        right: 24,
        zIndex: 10,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 16,
        backgroundColor: 'rgba(0,0,0,0.6)',
        borderWidth: 1,
        borderColor: COLORS.white10,
    },
    expandText: {
        fontSize: 12,
        color: '#fff',
    },
    evidenceImage: {
        width: '100%',
        height: 180,
        borderRadius: 16,
        marginBottom: 16,
        borderWidth: 1,
        borderColor: COLORS.white5,
    },
    evidenceFooter: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    userIconContainer: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: COLORS.white5,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: COLORS.white5,
    },
    evidenceText: {
        flex: 1,
    },
    evidenceLabel: {
        fontSize: 14,
        fontWeight: '500',
        color: '#fff',
        marginBottom: 2,
    },
    evidenceQuote: {
        fontSize: 12,
        color: COLORS.textSecondary,
    },
    section: {
        marginBottom: 16,
    },
    sectionLabel: {
        fontSize: 12,
        fontWeight: '500',
        color: COLORS.textSecondary,
        letterSpacing: 1,
        marginBottom: 12,
        marginLeft: 4,
    },
    orderCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.surfaceDark,
        borderRadius: 24,
        padding: 4,
        paddingRight: 16,
        borderWidth: 1,
        borderColor: COLORS.white5,
    },
    orderIconContainer: {
        marginRight: 12,
    },
    orderIconBg: {
        width: 72,
        height: 72,
        borderRadius: 20,
        backgroundColor: `${COLORS.primary}10`,
        borderWidth: 1,
        borderColor: COLORS.white5,
        justifyContent: 'center',
        alignItems: 'center',
        overflow: 'hidden',
    },
    orderNumber: {
        fontSize: 10,
        fontWeight: '700',
        color: COLORS.primary,
        marginTop: 4,
    },
    orderInfo: {
        flex: 1,
        paddingVertical: 8,
    },
    orderHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 4,
    },
    customerName: {
        fontSize: 16,
        fontWeight: '600',
        color: '#fff',
    },
    orderAmount: {
        fontSize: 16,
        fontWeight: '700',
        color: COLORS.primary,
    },
    orderItems: {
        fontSize: 14,
        color: COLORS.textSecondary,
        lineHeight: 20,
    },
    orderArrow: {
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: COLORS.white5,
        justifyContent: 'center',
        alignItems: 'center',
        marginLeft: 8,
    },
    spacer: {
        height: 16,
    },
    resolutionTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: '#fff',
        marginBottom: 16,
        marginLeft: 4,
    },
    fullRefundButton: {
        borderRadius: 32,
        padding: 1,
        backgroundColor: COLORS.primary,
        marginBottom: 12,
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.3,
        shadowRadius: 20,
        elevation: 8,
    },
    fullRefundInner: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: COLORS.primary,
        borderRadius: 31,
        paddingHorizontal: 20,
        paddingVertical: 16,
    },
    refundIconContainer: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: 'rgba(0,0,0,0.2)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    refundText: {
        flex: 1,
        marginLeft: 12,
    },
    fullRefundTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#000',
    },
    fullRefundSubtitle: {
        fontSize: 12,
        fontWeight: '500',
        color: 'rgba(0,0,0,0.7)',
        marginTop: 2,
    },
    partialRefundButton: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: `${COLORS.primary}05`,
        borderRadius: 32,
        borderWidth: 1,
        borderColor: `${COLORS.primary}30`,
        paddingHorizontal: 20,
        paddingVertical: 16,
        marginBottom: 12,
    },
    refundIconContainerOutline: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: `${COLORS.primary}20`,
        justifyContent: 'center',
        alignItems: 'center',
    },
    partialRefundTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: COLORS.primary,
    },
    partialRefundSubtitle: {
        fontSize: 12,
        fontWeight: '500',
        color: `${COLORS.primary}60`,
        marginTop: 2,
    },
    rejectButton: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.surfaceDark,
        borderRadius: 32,
        borderWidth: 1,
        borderColor: COLORS.white10,
        paddingHorizontal: 20,
        paddingVertical: 16,
        marginTop: 8,
    },
    refundIconContainerMuted: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: COLORS.white5,
        justifyContent: 'center',
        alignItems: 'center',
    },
    rejectTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: COLORS.textPrimary,
    },
    rejectSubtitle: {
        fontSize: 12,
        color: COLORS.textMuted,
        marginTop: 2,
    },
    bottomSpacer: {
        height: 80,
    },
    footer: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        padding: 16,
        paddingBottom: 24,
        backgroundColor: `${COLORS.backgroundDark}E6`,
        alignItems: 'center',
    },
    supportButton: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 20,
        backgroundColor: `${COLORS.surfaceDark}CC`,
        borderWidth: 1,
        borderColor: COLORS.white10,
    },
    supportText: {
        fontSize: 14,
        fontWeight: '500',
        color: COLORS.textSecondary,
    },
});

export default ComplaintDetailScreen;
