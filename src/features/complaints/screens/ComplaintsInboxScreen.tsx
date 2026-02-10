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
    SlidersHorizontal,
    AlertTriangle,
    Timer,
    ArrowRight,
    Headset,
} from 'lucide-react-native';

// Design tokens from mockup
const COLORS = {
    primary: '#00e5ff',
    amber: '#FFAB00',
    backgroundDark: '#000000',
    cardDark: '#121212',
    surfaceDark: '#1E1E1E',
    textPrimary: '#ffffff',
    textSecondary: '#9ca3af',
    textMuted: '#6b7280',
    white5: 'rgba(255,255,255,0.05)',
    white10: 'rgba(255,255,255,0.1)',
};

// Types
type TabType = 'unresolved' | 'resolved' | 'expired';
type PriorityType = 'high' | 'normal' | 'low';

interface Complaint {
    id: string;
    orderId: string;
    priority: PriorityType;
    issueType: string;
    description: string;
    timestamp: string;
    image?: string;
    autoRefundTime: string;
}

// Priority configuration
const PRIORITY_CONFIG = {
    high: {
        color: COLORS.amber,
        label: 'High Priority',
    },
    normal: {
        color: COLORS.primary,
        label: 'Normal Priority',
    },
    low: {
        color: COLORS.textSecondary,
        label: 'Low Priority',
    },
};

// Get priority dot style based on priority type
const getPriorityDotStyle = (priority: PriorityType) => {
    switch (priority) {
        case 'high':
            return {
                backgroundColor: COLORS.amber,
                shadowColor: COLORS.amber,
                shadowOffset: { width: 0, height: 0 },
                shadowOpacity: 0.6,
                shadowRadius: 8,
                elevation: 4,
            };
        case 'normal':
            return { backgroundColor: COLORS.primary };
        case 'low':
            return { backgroundColor: COLORS.textSecondary };
        default:
            return { backgroundColor: COLORS.textSecondary };
    }
};

// Mock data
const MOCK_COMPLAINTS: Complaint[] = [
    {
        id: '1',
        orderId: '#8821',
        priority: 'high',
        issueType: 'Spillage reported',
        description: 'Customer says the soup spilled all over the other items in the bag.',
        timestamp: '12:42 PM',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD21C5rYdRXg7vi9xAL6OY-lsF4pRmZqxgJFcsz9mp7ZWeLwxcPmbOfvNpHFB0KBZ-wSvW3BPsu68MNM1bPgVPcByLCRuefP1U8QNXQj9Yh-IbmR33QLnQnxuHAnNJGBcXpAOJ0eqpTwO9yRC7bpvwrTzWXtmVts9LFzV2eUf-recqt49nGIpPUqviT3RvKaQzo4dlq3HD8XUD3wHAtNfecO-GUl86B__1efRxzzVzwvCti5NsgP7J7uR4FOSDzgSxfjB3t9ZZvbrc',
        autoRefundTime: '02:14',
    },
    {
        id: '2',
        orderId: '#9942',
        priority: 'normal',
        issueType: 'Missing Item',
        description: '"I ordered a Diet Coke but didn\'t receive it with my meal."',
        timestamp: '12:30 PM',
        autoRefundTime: '14:30',
    },
    {
        id: '3',
        orderId: '#7731',
        priority: 'low',
        issueType: 'Wrong Temperature',
        description: 'Fries were cold upon arrival.',
        timestamp: '11:15 AM',
        autoRefundTime: '22:00',
    },
];

export const ComplaintsInboxScreen: React.FC = () => {
    const navigation = useNavigation();
    const { colors, isDarkMode } = useTheme();
    const [activeTab, setActiveTab] = useState<TabType>('unresolved');

    const tabs: { key: TabType; label: string }[] = [
        { key: 'unresolved', label: 'Unresolved' },
        { key: 'resolved', label: 'Resolved' },
        { key: 'expired', label: 'Expired' },
    ];

    const renderComplaintCard = (complaint: Complaint) => {
        const priorityConfig = PRIORITY_CONFIG[complaint.priority];
        const isHighPriority = complaint.priority === 'high';

        return (
            <View key={complaint.id} style={styles.complaintCard}>
                {/* Header Row */}
                <View style={styles.cardHeader}>
                    <View>
                        <View style={styles.priorityRow}>
                            <View style={[styles.priorityDot, getPriorityDotStyle(complaint.priority)]} />
                            <Text style={[styles.priorityLabel, { color: priorityConfig.color }]}>
                                {priorityConfig.label}
                            </Text>
                        </View>
                        <Text style={styles.orderId}>Order {complaint.orderId}</Text>
                    </View>
                    <Text style={styles.timestamp}>{complaint.timestamp}</Text>
                </View>

                {/* Issue Content */}
                <View style={styles.issueContent}>
                    <View style={styles.issueTextContainer}>
                        <Text style={styles.issueType}>{complaint.issueType}</Text>
                        <Text style={styles.issueDescription} numberOfLines={2}>
                            {complaint.description}
                        </Text>
                    </View>
                    {complaint.image && (
                        <Image source={{ uri: complaint.image }} style={styles.issueImage} />
                    )}
                </View>

                {/* Action Row */}
                <View style={styles.actionRow}>
                    <View>
                        <Text style={styles.autoRefundLabel}>AUTO-REFUND IN</Text>
                        <View style={styles.timerRow}>
                            <Timer size={18} color={isHighPriority ? COLORS.amber : COLORS.primary} />
                            <Text style={[styles.timerText, { color: isHighPriority ? COLORS.amber : COLORS.primary }]}>
                                {complaint.autoRefundTime}
                            </Text>
                        </View>
                    </View>
                    <TouchableOpacity
                        style={[
                            styles.resolveButton,
                            isHighPriority && styles.resolveButtonPrimary,
                        ]}
                        activeOpacity={0.8}
                    >
                        <Text style={[styles.resolveButtonText, isHighPriority && styles.resolveButtonTextPrimary]}>
                            Resolve
                        </Text>
                        <ArrowRight size={16} color={isHighPriority ? '#000' : '#fff'} />
                    </TouchableOpacity>
                </View>
            </View>
        );
    };

    return (
        <SafeAreaView style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Complaints</Text>
                <TouchableOpacity style={styles.filterButton} activeOpacity={0.7}>
                    <SlidersHorizontal size={24} color="#fff" />
                </TouchableOpacity>
            </View>

            <ScrollView
                style={styles.content}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.contentContainer}
            >
                {/* Tabs */}
                <View style={styles.tabsContainer}>
                    <View style={styles.tabsWrapper}>
                        {tabs.map((tab) => (
                            <TouchableOpacity
                                key={tab.key}
                                style={[
                                    styles.tab,
                                    activeTab === tab.key && styles.tabActive,
                                ]}
                                onPress={() => setActiveTab(tab.key)}
                                activeOpacity={0.8}
                            >
                                <Text
                                    style={[
                                        styles.tabText,
                                        activeTab === tab.key && styles.tabTextActive,
                                    ]}
                                >
                                    {tab.label}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                </View>

                {/* Critical Notice */}
                <View style={styles.noticeContainer}>
                    <View style={styles.noticeBadge}>
                        <AlertTriangle size={16} color={COLORS.amber} />
                        <Text style={styles.noticeText}>1 ticket expiring in {'<'} 5 mins</Text>
                    </View>
                </View>

                {/* Complaint Cards */}
                <View style={styles.cardsContainer}>
                    {MOCK_COMPLAINTS.map(renderComplaintCard)}
                </View>

                {/* Bottom Spacer */}
                <View style={styles.bottomSpacer} />
            </ScrollView>

            {/* Floating Support FAB */}
            <TouchableOpacity style={styles.supportFab} activeOpacity={0.8}>
                <Headset size={24} color="#fff" />
            </TouchableOpacity>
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
        paddingHorizontal: 20,
        paddingTop: 12,
        paddingBottom: 16,
        backgroundColor: `${COLORS.backgroundDark}F2`,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.white5,
    },
    headerTitle: {
        fontSize: 32,
        fontWeight: '800',
        color: '#fff',
        letterSpacing: -1,
    },
    filterButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: COLORS.surfaceDark,
        justifyContent: 'center',
        alignItems: 'center',
    },
    content: {
        flex: 1,
    },
    contentContainer: {
        paddingBottom: 100,
    },
    tabsContainer: {
        paddingHorizontal: 20,
        paddingVertical: 16,
    },
    tabsWrapper: {
        flexDirection: 'row',
        backgroundColor: COLORS.surfaceDark,
        borderRadius: 24,
        padding: 4,
    },
    tab: {
        flex: 1,
        paddingVertical: 10,
        paddingHorizontal: 16,
        borderRadius: 20,
        alignItems: 'center',
    },
    tabActive: {
        backgroundColor: COLORS.primary,
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 4,
    },
    tabText: {
        fontSize: 14,
        fontWeight: '600',
        color: COLORS.textSecondary,
    },
    tabTextActive: {
        color: '#000',
    },
    noticeContainer: {
        paddingHorizontal: 20,
        paddingBottom: 8,
    },
    noticeBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: 20,
        backgroundColor: `${COLORS.amber}10`,
        borderWidth: 1,
        borderColor: `${COLORS.amber}20`,
    },
    noticeText: {
        fontSize: 12,
        fontWeight: '600',
        color: COLORS.amber,
    },
    cardsContainer: {
        paddingHorizontal: 20,
        gap: 16,
    },
    complaintCard: {
        backgroundColor: COLORS.cardDark,
        borderRadius: 32,
        padding: 20,
        borderWidth: 1,
        borderColor: COLORS.white5,
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 12,
    },
    priorityRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        marginBottom: 4,
    },
    priorityDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
    },
    highPriorityDot: {
        backgroundColor: COLORS.amber,
        shadowColor: COLORS.amber,
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.6,
        shadowRadius: 8,
        elevation: 4,
    },
    normalPriorityDot: {
        backgroundColor: COLORS.primary,
    },
    lowPriorityDot: {
        backgroundColor: COLORS.textSecondary,
    },
    priorityLabel: {
        fontSize: 12,
        fontWeight: '700',
        letterSpacing: 0.5,
        textTransform: 'uppercase',
    },
    orderId: {
        fontSize: 20,
        fontWeight: '700',
        color: '#fff',
    },
    timestamp: {
        fontSize: 12,
        fontFamily: 'monospace',
        color: COLORS.textSecondary,
    },
    issueContent: {
        flexDirection: 'row',
        gap: 16,
        marginBottom: 16,
    },
    issueTextContainer: {
        flex: 1,
    },
    issueType: {
        fontSize: 16,
        fontWeight: '600',
        color: '#fff',
        marginBottom: 4,
    },
    issueDescription: {
        fontSize: 14,
        color: COLORS.textSecondary,
        lineHeight: 20,
    },
    issueImage: {
        width: 64,
        height: 64,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: COLORS.white5,
    },
    actionRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 12,
    },
    autoRefundLabel: {
        fontSize: 10,
        fontWeight: '600',
        color: COLORS.textMuted,
        letterSpacing: 0.5,
        marginBottom: 4,
    },
    timerRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },
    timerText: {
        fontSize: 24,
        fontWeight: '700',
        fontFamily: 'monospace',
        letterSpacing: -0.5,
    },
    resolveButton: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        height: 48,
        borderRadius: 24,
        backgroundColor: COLORS.surfaceDark,
        borderWidth: 1,
        borderColor: COLORS.white10,
    },
    resolveButtonPrimary: {
        backgroundColor: COLORS.primary,
        borderColor: COLORS.primary,
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.2,
        shadowRadius: 15,
        elevation: 4,
    },
    resolveButtonText: {
        fontSize: 14,
        fontWeight: '700',
        color: '#fff',
    },
    resolveButtonTextPrimary: {
        color: '#000',
    },
    bottomSpacer: {
        height: 100,
    },
    supportFab: {
        position: 'absolute',
        bottom: 100,
        right: 20,
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: COLORS.surfaceDark,
        borderWidth: 1,
        borderColor: COLORS.white10,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 6,
    },
});

export default ComplaintsInboxScreen;
