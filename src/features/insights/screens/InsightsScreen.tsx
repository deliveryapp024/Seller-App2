import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    Image,
    Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../../../hooks/useTheme';
import {
    Rocket,
    HelpCircle,
    TrendingUp,
    Megaphone,
    Tag,
    Camera,
    MessageSquare,
    ChevronRight,
} from 'lucide-react-native';

const { width } = Dimensions.get('window');

// Design tokens
const COLORS = {
    primary: '#00e5ff',
    backgroundDark: '#000000',
    cardDark: '#121212',
    emerald400: '#34d399',
    emerald500: '#10b981',
    amber500: '#f59e0b',
    purple400: '#a78bfa',
    gray400: '#9ca3af',
    gray500: '#6b7280',
    white5: 'rgba(255,255,255,0.05)',
    white10: 'rgba(255,255,255,0.1)',
};

export const InsightsScreen: React.FC = () => {
    const { colors, isDarkMode } = useTheme();

    const bgColor = COLORS.backgroundDark;
    const cardColor = COLORS.cardDark;

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: bgColor }]}>
            {/* Header */}
            <View style={styles.header}>
                <View style={styles.headerLeft}>
                    <Rocket size={24} color={COLORS.primary} />
                    <Text style={styles.headerTitle}>Growth Buddy</Text>
                </View>
                <View style={styles.headerRight}>
                    <TouchableOpacity style={[styles.iconBtn, { backgroundColor: '#1A1A1A' }]}>
                        <HelpCircle size={20} color={COLORS.gray400} />
                    </TouchableOpacity>
                    <View style={styles.profilePic}>
                        <Image
                            source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBKxAA-pMeuvIQ1QDQEyEOnlJDviHjvpQja3v_lNTHeEqHmn4zEYeQ6B87PJDLmIvzFXCoiC4HUn-IaCMakqpJYQVv0VHAGRATU3Jyw1jPZShseckoLpnzBtLf-24ck5GiTiwQyPPNp31KgIwLacgscZzOgsA0UI4SKXw3k917v0YmrjrMz4bgN41L5HVZybyZZkfIsc2yPJEczd-Nqy8Bxvch9MTVSReXO2Yk_yoVO54SN0je-pT-_dGaOZScCyBrgfHoTfJ4leV0' }}
                            style={styles.profileImage}
                        />
                    </View>
                </View>
            </View>

            <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
                {/* Revenue Card */}
                <View style={[styles.revenueCard, { backgroundColor: cardColor }]}>
                    <View style={styles.revenueGlow} />
                    <View style={styles.revenueContent}>
                        <Text style={styles.revenueLabel}>TODAY'S REVENUE</Text>
                        <View style={styles.revenueRow}>
                            <Text style={styles.revenueValue}>₹12,400</Text>
                            <View style={styles.trendBadge}>
                                <TrendingUp size={14} color={COLORS.emerald400} />
                                <Text style={styles.trendText}>+12%</Text>
                            </View>
                        </View>
                        <Text style={styles.revenueSubtext}>Vs. yesterday (₹11,050)</Text>
                    </View>
                </View>

                {/* Quick Actions */}
                <View style={styles.section}>
                    <View style={styles.sectionHeader}>
                        <Text style={styles.sectionTitle}>Quick Actions</Text>
                        <TouchableOpacity>
                            <Text style={styles.viewAllText}>View All</Text>
                        </TouchableOpacity>
                    </View>

                    <ScrollView
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        contentContainerStyle={styles.actionsContainer}
                        snapToInterval={width * 0.75 + 16}
                        decelerationRate="fast"
                    >
                        {/* Ad Campaign Card */}
                        <View style={[styles.actionCard, { backgroundColor: cardColor }]}>
                            <View style={styles.actionImageContainer}>
                                <View style={styles.actionIconOverlay}>
                                    <Megaphone size={20} color="#fff" />
                                </View>
                            </View>
                            <View style={styles.actionContent}>
                                <Text style={styles.actionTitle}>Run Ad Campaign</Text>
                                <Text style={styles.actionDesc}>Target 5k+ hungry customers in your delivery zone.</Text>
                                <TouchableOpacity style={styles.actionBtn}>
                                    <Text style={styles.actionBtnText}>Activate</Text>
                                    <ChevronRight size={18} color="#000" />
                                </TouchableOpacity>
                            </View>
                        </View>

                        {/* Promo Card */}
                        <View style={[styles.actionCard, { backgroundColor: cardColor }]}>
                            <View style={[styles.actionImageContainer, { backgroundColor: '#2C2C2C' }]}>
                                <View style={styles.actionIconOverlay}>
                                    <Tag size={20} color="#fff" />
                                </View>
                            </View>
                            <View style={styles.actionContent}>
                                <Text style={styles.actionTitle}>Add Promo Code</Text>
                                <Text style={styles.actionDesc}>Boost conversion by 10% this weekend.</Text>
                                <TouchableOpacity style={[styles.actionBtn, styles.actionBtnSecondary]}>
                                    <Text style={styles.actionBtnTextSecondary}>Create Promo</Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    </ScrollView>
                </View>

                {/* Performance Benchmarking */}
                <View style={styles.section}>
                    <Text style={[styles.sectionTitle, { paddingHorizontal: 16 }]}>Performance Benchmarking</Text>
                    <View style={[styles.benchmarkCard, { backgroundColor: cardColor }]}>
                        <View style={styles.benchmarkHeader}>
                            <View>
                                <Text style={styles.benchmarkLabel}>CONVERSION RATE</Text>
                                <Text style={styles.benchmarkValue}>
                                    3.5% <Text style={styles.benchmarkAvg}>vs 2.8% avg</Text>
                                </Text>
                            </View>
                            <View style={styles.legendContainer}>
                                <View style={styles.legendItem}>
                                    <View style={[styles.legendDot, { backgroundColor: COLORS.primary }]} />
                                    <Text style={styles.legendText}>You</Text>
                                </View>
                                <View style={styles.legendItem}>
                                    <View style={[styles.legendDot, { backgroundColor: COLORS.gray500 }]} />
                                    <Text style={styles.legendTextMuted}>City Avg</Text>
                                </View>
                            </View>
                        </View>

                        {/* Simple Chart Placeholder */}
                        <View style={styles.chartContainer}>
                            <View style={styles.chartLine} />
                            <View style={[styles.chartLineUser, { backgroundColor: COLORS.primary }]} />
                            <View style={[styles.chartPeak, { borderColor: COLORS.primary }]}>
                                <Text style={styles.peakLabel}>Peak</Text>
                            </View>
                        </View>

                        {/* Insights Pills */}
                        <View style={styles.pillsContainer}>
                            <View style={[styles.pill, { backgroundColor: 'rgba(52, 211, 153, 0.1)', borderColor: 'rgba(52, 211, 153, 0.2)' }]}>
                                <TrendingUp size={14} color={COLORS.emerald400} />
                                <Text style={[styles.pillText, { color: COLORS.emerald400 }]}>Top 5% in Zone</Text>
                            </View>
                            <View style={[styles.pill, { backgroundColor: 'rgba(167, 139, 250, 0.1)', borderColor: 'rgba(167, 139, 250, 0.2)' }]}>
                                <Text style={[styles.pillText, { color: COLORS.purple400 }]}>⚡ High Traffic</Text>
                            </View>
                        </View>
                    </View>
                </View>

                {/* Needs Attention */}
                <View style={styles.section}>
                    <View style={styles.attentionHeader}>
                        <Text style={styles.sectionTitle}>Needs Attention</Text>
                        <View style={styles.attentionDot} />
                    </View>

                    <View style={styles.attentionList}>
                        {/* Item 1 */}
                        <View style={[styles.attentionCard, { backgroundColor: cardColor }]}>
                            <View style={[styles.attentionIcon, { backgroundColor: 'rgba(245, 158, 11, 0.1)' }]}>
                                <Camera size={24} color={COLORS.amber500} />
                            </View>
                            <View style={styles.attentionContent}>
                                <Text style={styles.attentionTitle}>Menu Photos Missing</Text>
                                <Text style={styles.attentionDesc}>3 items have no images</Text>
                            </View>
                            <TouchableOpacity style={styles.attentionBtn}>
                                <Text style={styles.attentionBtnText}>Upload</Text>
                            </TouchableOpacity>
                        </View>

                        {/* Item 2 */}
                        <View style={[styles.attentionCard, { backgroundColor: cardColor }]}>
                            <View style={[styles.attentionIcon, { backgroundColor: 'rgba(245, 158, 11, 0.1)' }]}>
                                <MessageSquare size={24} color={COLORS.amber500} />
                            </View>
                            <View style={styles.attentionContent}>
                                <Text style={styles.attentionTitle}>Feedback Waiting</Text>
                                <Text style={styles.attentionDesc}>2 new low ratings</Text>
                            </View>
                            <TouchableOpacity style={styles.attentionBtn}>
                                <Text style={styles.attentionBtnText}>Reply</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>

                <View style={{ height: 100 }} />
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.white5,
    },
    headerLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: '#fff',
    },
    headerRight: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    iconBtn: {
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
    },
    profilePic: {
        width: 40,
        height: 40,
        borderRadius: 20,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: COLORS.white10,
    },
    profileImage: {
        width: '100%',
        height: '100%',
    },
    content: {
        flex: 1,
    },
    revenueCard: {
        margin: 16,
        borderRadius: 32,
        padding: 24,
        borderWidth: 1,
        borderColor: COLORS.white5,
        overflow: 'hidden',
        position: 'relative',
    },
    revenueGlow: {
        position: 'absolute',
        top: -40,
        right: -40,
        width: 128,
        height: 128,
        borderRadius: 64,
        backgroundColor: 'rgba(0, 229, 255, 0.1)',
    },
    revenueContent: {
        position: 'relative',
        zIndex: 10,
    },
    revenueLabel: {
        fontSize: 12,
        fontWeight: '500',
        color: COLORS.gray400,
        letterSpacing: 1,
    },
    revenueRow: {
        flexDirection: 'row',
        alignItems: 'baseline',
        gap: 12,
        marginTop: 4,
    },
    revenueValue: {
        fontSize: 36,
        fontWeight: '700',
        color: '#fff',
        letterSpacing: -1,
    },
    trendBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
        backgroundColor: 'rgba(52, 211, 153, 0.1)',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 16,
    },
    trendText: {
        fontSize: 12,
        fontWeight: '700',
        color: COLORS.emerald400,
    },
    revenueSubtext: {
        fontSize: 12,
        color: COLORS.gray500,
        marginTop: 8,
    },
    section: {
        marginTop: 24,
    },
    sectionHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        marginBottom: 12,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#fff',
    },
    viewAllText: {
        fontSize: 14,
        fontWeight: '500',
        color: COLORS.primary,
    },
    actionsContainer: {
        paddingLeft: 16,
        gap: 16,
    },
    actionCard: {
        width: width * 0.75,
        borderRadius: 32,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: COLORS.white5,
    },
    actionImageContainer: {
        height: 100,
        backgroundColor: '#1A1A1A',
        justifyContent: 'center',
        alignItems: 'center',
    },
    actionIconOverlay: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: 'rgba(0,0,0,0.4)',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: COLORS.white10,
    },
    actionContent: {
        padding: 20,
    },
    actionTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#fff',
    },
    actionDesc: {
        fontSize: 14,
        color: COLORS.gray400,
        marginTop: 4,
        lineHeight: 20,
    },
    actionBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        backgroundColor: COLORS.primary,
        paddingVertical: 12,
        borderRadius: 24,
        marginTop: 16,
    },
    actionBtnText: {
        fontSize: 16,
        fontWeight: '700',
        color: '#000',
    },
    actionBtnSecondary: {
        backgroundColor: '#2C2C2C',
        borderWidth: 1,
        borderColor: COLORS.white10,
    },
    actionBtnTextSecondary: {
        fontSize: 16,
        fontWeight: '700',
        color: '#fff',
    },
    benchmarkCard: {
        marginHorizontal: 16,
        marginTop: 12,
        borderRadius: 32,
        padding: 24,
        borderWidth: 1,
        borderColor: COLORS.white5,
    },
    benchmarkHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 24,
    },
    benchmarkLabel: {
        fontSize: 10,
        fontWeight: '600',
        color: COLORS.gray400,
        letterSpacing: 1,
    },
    benchmarkValue: {
        fontSize: 24,
        fontWeight: '700',
        color: '#fff',
        marginTop: 4,
    },
    benchmarkAvg: {
        fontSize: 14,
        fontWeight: '400',
        color: COLORS.gray400,
    },
    legendContainer: {
        flexDirection: 'row',
        gap: 16,
    },
    legendItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },
    legendDot: {
        width: 10,
        height: 10,
        borderRadius: 5,
    },
    legendText: {
        fontSize: 12,
        color: '#d1d5db',
    },
    legendTextMuted: {
        fontSize: 12,
        color: COLORS.gray500,
    },
    chartContainer: {
        height: 120,
        position: 'relative',
        marginBottom: 24,
    },
    chartLine: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: 2,
        backgroundColor: '#333',
        borderStyle: 'dashed',
    },
    chartLineUser: {
        position: 'absolute',
        bottom: 40,
        left: 0,
        right: 0,
        height: 3,
        borderRadius: 2,
    },
    chartPeak: {
        position: 'absolute',
        top: 20,
        left: '50%',
        transform: [{ translateX: -20 }],
        backgroundColor: COLORS.primary,
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 6,
    },
    peakLabel: {
        fontSize: 10,
        fontWeight: '700',
        color: '#000',
    },
    pillsContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
    },
    pill: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 16,
        borderWidth: 1,
    },
    pillText: {
        fontSize: 12,
        fontWeight: '600',
    },
    attentionHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        paddingHorizontal: 16,
        marginBottom: 12,
    },
    attentionDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: COLORS.amber500,
    },
    attentionList: {
        paddingHorizontal: 16,
        gap: 12,
    },
    attentionCard: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
        borderRadius: 24,
        borderWidth: 1,
        borderColor: COLORS.white5,
        gap: 16,
    },
    attentionIcon: {
        width: 48,
        height: 48,
        borderRadius: 24,
        justifyContent: 'center',
        alignItems: 'center',
    },
    attentionContent: {
        flex: 1,
    },
    attentionTitle: {
        fontSize: 14,
        fontWeight: '600',
        color: '#fff',
    },
    attentionDesc: {
        fontSize: 12,
        color: COLORS.gray500,
        marginTop: 2,
    },
    attentionBtn: {
        paddingHorizontal: 16,
        paddingVertical: 8,
        backgroundColor: COLORS.white5,
        borderRadius: 16,
    },
    attentionBtnText: {
        fontSize: 12,
        fontWeight: '700',
        color: '#fff',
    },
});

export default InsightsScreen;
