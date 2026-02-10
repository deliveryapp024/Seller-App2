import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    TextInput,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '../../../hooks/useTheme';
import {
    ArrowLeft,
    Search,
    Receipt,
    CreditCard,
    Smartphone,
    TrendingUp,
    Mail,
    CheckCircle,
    MessageCircle,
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

// Mock data
const TOPIC_CARDS = [
    {
        id: '1',
        title: 'Order Issues',
        icon: Receipt,
    },
    {
        id: '2',
        title: 'Payout Queries',
        icon: CreditCard,
    },
    {
        id: '3',
        title: 'App Support',
        icon: Smartphone,
    },
    {
        id: '4',
        title: 'Growth & Menu',
        icon: TrendingUp,
    },
];

const RECENT_TICKETS = [
    {
        id: '4029',
        title: 'Ticket #4029 - Menu Update',
        subtitle: 'Updated 2 hours ago',
        status: 'In Progress',
        icon: Mail,
        statusColor: COLORS.primary,
    },
    {
        id: '3910',
        title: 'Ticket #3910 - Payment Delay',
        subtitle: 'Resolved yesterday',
        status: 'Closed',
        icon: CheckCircle,
        statusColor: COLORS.textSecondary,
    },
];

export const HelpCenterScreen: React.FC = () => {
    const navigation = useNavigation();
    const { colors, isDarkMode } = useTheme();
    const [searchQuery, setSearchQuery] = useState('');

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
                <TouchableOpacity style={styles.historyBtn}>
                    <Text style={styles.historyBtnText}>History</Text>
                </TouchableOpacity>
            </View>

            <ScrollView
                style={styles.content}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.contentContainer}
            >
                {/* Greeting */}
                <View style={styles.greetingSection}>
                    <Text style={styles.greeting}>Hi, how can we help?</Text>
                </View>

                {/* Search */}
                <View style={styles.searchContainer}>
                    <View style={styles.searchInputContainer}>
                        <Search
                            size={20}
                            color={COLORS.textSecondary}
                            style={styles.searchIcon}
                        />
                        <TextInput
                            style={styles.searchInput}
                            placeholder="Search for issues or FAQs"
                            placeholderTextColor={COLORS.textSecondary}
                            value={searchQuery}
                            onChangeText={setSearchQuery}
                        />
                    </View>
                </View>

                {/* Topics Grid */}
                <View style={styles.topicsSection}>
                    <Text style={styles.sectionLabel}>Browse by Topic</Text>
                    <View style={styles.topicsGrid}>
                        {TOPIC_CARDS.map((topic) => {
                            const IconComponent = topic.icon;
                            return (
                                <TouchableOpacity
                                    key={topic.id}
                                    style={styles.topicCard}
                                    activeOpacity={0.8}
                                >
                                    <View style={styles.topicIconContainer}>
                                        <IconComponent
                                            size={24}
                                            color={COLORS.primary}
                                        />
                                    </View>
                                    <Text style={styles.topicTitle}>
                                        {topic.title}
                                    </Text>
                                </TouchableOpacity>
                            );
                        })}
                    </View>
                </View>

                {/* Recent Activity */}
                <View style={styles.activitySection}>
                    <Text style={styles.sectionLabel}>Recent Activity</Text>
                    <View style={styles.ticketsList}>
                        {RECENT_TICKETS.map((ticket) => {
                            const IconComponent = ticket.icon;
                            return (
                                <TouchableOpacity
                                    key={ticket.id}
                                    style={styles.ticketItem}
                                    activeOpacity={0.8}
                                >
                                    <View style={styles.ticketLeft}>
                                        <View style={styles.ticketIconContainer}>
                                            <IconComponent
                                                size={20}
                                                color={COLORS.textSecondary}
                                            />
                                        </View>
                                        <View>
                                            <Text style={styles.ticketTitle}>
                                                {ticket.title}
                                            </Text>
                                            <Text style={styles.ticketSubtitle}>
                                                {ticket.subtitle}
                                            </Text>
                                        </View>
                                    </View>
                                    <View
                                        style={[
                                            styles.statusBadge,
                                            {
                                                backgroundColor: `${ticket.statusColor}10`,
                                                borderColor: `${ticket.statusColor}20`,
                                            },
                                        ]}
                                    >
                                        <Text
                                            style={[
                                                styles.statusText,
                                                { color: ticket.statusColor },
                                            ]}
                                        >
                                            {ticket.status}
                                        </Text>
                                    </View>
                                </TouchableOpacity>
                            );
                        })}
                    </View>

                    <TouchableOpacity style={styles.viewAllBtn}>
                        <Text style={styles.viewAllText}>View all tickets</Text>
                    </TouchableOpacity>
                </View>

                {/* Bottom Spacer */}
                <View style={styles.bottomSpacer} />
            </ScrollView>

            {/* FAB */}
            <TouchableOpacity style={styles.fab} activeOpacity={0.8}>
                <MessageCircle size={28} color={COLORS.backgroundDark} fill={COLORS.backgroundDark} />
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
        paddingHorizontal: 16,
        paddingTop: 48,
        paddingBottom: 8,
    },
    backBtn: {
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: COLORS.white5,
    },
    title: {
        fontSize: 18,
        fontWeight: '700',
        color: COLORS.textPrimary,
    },
    historyBtn: {
        paddingHorizontal: 8,
        paddingVertical: 4,
    },
    historyBtnText: {
        fontSize: 14,
        fontWeight: '700',
        color: COLORS.primary,
        letterSpacing: 0.5,
    },
    content: {
        flex: 1,
    },
    contentContainer: {
        paddingHorizontal: 20,
    },
    greetingSection: {
        paddingTop: 16,
        paddingBottom: 24,
    },
    greeting: {
        fontSize: 24,
        fontWeight: '700',
        color: COLORS.textPrimary,
        lineHeight: 32,
    },
    searchContainer: {
        marginBottom: 32,
    },
    searchInputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.surfaceDark,
        borderRadius: 16,
        paddingHorizontal: 16,
        height: 56,
        borderWidth: 1,
        borderColor: COLORS.borderDark,
    },
    searchIcon: {
        marginRight: 12,
    },
    searchInput: {
        flex: 1,
        fontSize: 16,
        color: COLORS.textPrimary,
    },
    topicsSection: {
        marginBottom: 32,
    },
    sectionLabel: {
        fontSize: 12,
        fontWeight: '700',
        color: COLORS.textSecondary,
        textTransform: 'uppercase',
        letterSpacing: 1,
        marginBottom: 16,
    },
    topicsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 16,
    },
    topicCard: {
        width: '47%',
        backgroundColor: COLORS.surfaceDark,
        borderRadius: 16,
        padding: 20,
        borderWidth: 1,
        borderColor: COLORS.borderDark,
        gap: 12,
    },
    topicIconContainer: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: `${COLORS.primary}20`,
        justifyContent: 'center',
        alignItems: 'center',
    },
    topicTitle: {
        fontSize: 16,
        fontWeight: '700',
        color: COLORS.textPrimary,
    },
    activitySection: {
        marginBottom: 24,
    },
    ticketsList: {
        gap: 12,
    },
    ticketItem: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: COLORS.surfaceDark,
        borderRadius: 16,
        padding: 16,
        borderWidth: 1,
        borderColor: COLORS.borderDark,
    },
    ticketLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    ticketIconContainer: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: COLORS.white5,
        justifyContent: 'center',
        alignItems: 'center',
    },
    ticketTitle: {
        fontSize: 14,
        fontWeight: '500',
        color: COLORS.textPrimary,
    },
    ticketSubtitle: {
        fontSize: 12,
        color: COLORS.textSecondary,
        marginTop: 2,
    },
    statusBadge: {
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 12,
        borderWidth: 1,
    },
    statusText: {
        fontSize: 12,
        fontWeight: '700',
    },
    viewAllBtn: {
        alignSelf: 'center',
        marginTop: 16,
        paddingVertical: 8,
    },
    viewAllText: {
        fontSize: 14,
        fontWeight: '500',
        color: COLORS.primary,
    },
    bottomSpacer: {
        height: 100,
    },
    fab: {
        position: 'absolute',
        bottom: 24,
        right: 24,
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: COLORS.primary,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 12,
        elevation: 8,
    },
});

export default HelpCenterScreen;
