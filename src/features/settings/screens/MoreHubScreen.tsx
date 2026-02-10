import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useTheme } from '../../../hooks/useTheme';
import {
    Store,
    Calendar,
    Clock,
    MessageSquare,
    Star,
    HelpCircle,
    ChevronRight,
    User,
    Bell,
    Shield,
    LogOut,
} from 'lucide-react-native';
import { MoreStackParamList } from '../../../navigation/MoreNavigator';

// Design tokens
const COLORS = {
    primary: '#00e5ff',
    backgroundDark: '#000000',
    surfaceDark: '#121212',
    cardDark: '#1A1A1A',
    borderDark: '#2A2A2A',
    gray400: '#9ca3af',
    gray500: '#6b7280',
    red500: '#ef4444',
};

type NavigationProp = NativeStackNavigationProp<MoreStackParamList>;

interface MenuItemProps {
    icon: React.ReactNode;
    title: string;
    subtitle?: string;
    onPress: () => void;
    showBadge?: boolean;
    badgeCount?: number;
    isDestructive?: boolean;
}

const MenuItem: React.FC<MenuItemProps> = ({
    icon,
    title,
    subtitle,
    onPress,
    showBadge,
    badgeCount,
    isDestructive,
}) => (
    <TouchableOpacity style={styles.menuItem} onPress={onPress}>
        <View style={[styles.menuIcon, isDestructive && styles.menuIconDestructive]}>
            {icon}
        </View>
        <View style={styles.menuContent}>
            <Text style={[styles.menuTitle, isDestructive && styles.menuTitleDestructive]}>
                {title}
            </Text>
            {subtitle && <Text style={styles.menuSubtitle}>{subtitle}</Text>}
        </View>
        <View style={styles.menuRight}>
            {showBadge && badgeCount && badgeCount > 0 && (
                <View style={styles.badge}>
                    <Text style={styles.badgeText}>{badgeCount}</Text>
                </View>
            )}
            <ChevronRight size={20} color={COLORS.gray500} />
        </View>
    </TouchableOpacity>
);

export const MoreHubScreen: React.FC = () => {
    const { colors, isDarkMode } = useTheme();
    const navigation = useNavigation<NavigationProp>();

    return (
        <SafeAreaView style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <Text style={styles.headerTitle}>More</Text>
            </View>

            <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
                {/* Profile Card */}
                <TouchableOpacity style={styles.profileCard}>
                    <View style={styles.profileAvatar}>
                        <User size={28} color={COLORS.primary} />
                    </View>
                    <View style={styles.profileInfo}>
                        <Text style={styles.profileName}>Downtown Branch</Text>
                        <Text style={styles.profileEmail}>owner@restaurant.com</Text>
                    </View>
                    <ChevronRight size={20} color={COLORS.gray500} />
                </TouchableOpacity>

                {/* Store Settings Section */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>STORE SETTINGS</Text>
                    <View style={styles.menuGroup}>
                        <MenuItem
                            icon={<Store size={20} color={COLORS.primary} />}
                            title="Outlet Settings"
                            subtitle="Operating status, timings"
                            onPress={() => navigation.navigate('OutletSettings')}
                        />
                        <MenuItem
                            icon={<Calendar size={20} color={COLORS.primary} />}
                            title="Edit Schedule"
                            subtitle="Weekly hours"
                            onPress={() => navigation.navigate('EditSchedule')}
                        />
                        <MenuItem
                            icon={<Clock size={20} color={COLORS.primary} />}
                            title="Schedule Time-Off"
                            subtitle="Holidays, closures"
                            onPress={() => navigation.navigate('TimeOff')}
                        />
                    </View>
                </View>

                {/* Customer Engagement Section */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>CUSTOMER ENGAGEMENT</Text>
                    <View style={styles.menuGroup}>
                        <MenuItem
                            icon={<MessageSquare size={20} color="#f59e0b" />}
                            title="Complaints"
                            subtitle="View & resolve issues"
                            onPress={() => navigation.navigate('ComplaintsInbox')}
                            showBadge
                            badgeCount={3}
                        />
                        <MenuItem
                            icon={<Star size={20} color="#eab308" />}
                            title="Reviews & Ratings"
                            subtitle="Customer feedback"
                            onPress={() => navigation.navigate('ReviewsOverview')}
                        />
                    </View>
                </View>

                {/* Support Section */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>HELP & SUPPORT</Text>
                    <View style={styles.menuGroup}>
                        <MenuItem
                            icon={<HelpCircle size={20} color="#22c55e" />}
                            title="Help Center"
                            subtitle="FAQs, guides, support"
                            onPress={() => navigation.navigate('HelpCenter')}
                        />
                    </View>
                </View>

                {/* Account Section */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>ACCOUNT</Text>
                    <View style={styles.menuGroup}>
                        <MenuItem
                            icon={<Bell size={20} color={COLORS.gray400} />}
                            title="Notifications"
                            subtitle="Push, email preferences"
                            onPress={() => { }}
                        />
                        <MenuItem
                            icon={<Shield size={20} color={COLORS.gray400} />}
                            title="Privacy & Security"
                            subtitle="Account protection"
                            onPress={() => { }}
                        />
                        <MenuItem
                            icon={<LogOut size={20} color={COLORS.red500} />}
                            title="Log Out"
                            onPress={() => { }}
                            isDestructive
                        />
                    </View>
                </View>

                {/* App Info */}
                <View style={styles.appInfo}>
                    <Text style={styles.appVersion}>Seller App v1.0.0</Text>
                </View>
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
        paddingHorizontal: 20,
        paddingTop: 16,
        paddingBottom: 16,
    },
    headerTitle: {
        fontSize: 28,
        fontWeight: '700',
        color: '#fff',
    },
    content: {
        flex: 1,
    },
    profileCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.surfaceDark,
        marginHorizontal: 16,
        marginBottom: 24,
        padding: 16,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: COLORS.borderDark,
    },
    profileAvatar: {
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: 'rgba(0,229,255,0.1)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    profileInfo: {
        flex: 1,
        marginLeft: 12,
    },
    profileName: {
        fontSize: 18,
        fontWeight: '600',
        color: '#fff',
    },
    profileEmail: {
        fontSize: 14,
        color: COLORS.gray400,
        marginTop: 2,
    },
    section: {
        marginBottom: 24,
    },
    sectionTitle: {
        fontSize: 12,
        fontWeight: '600',
        color: COLORS.gray500,
        letterSpacing: 0.5,
        paddingHorizontal: 20,
        marginBottom: 8,
    },
    menuGroup: {
        backgroundColor: COLORS.surfaceDark,
        marginHorizontal: 16,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: COLORS.borderDark,
        overflow: 'hidden',
    },
    menuItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 14,
        paddingHorizontal: 16,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.borderDark,
    },
    menuIcon: {
        width: 40,
        height: 40,
        borderRadius: 12,
        backgroundColor: 'rgba(0,229,255,0.1)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    menuIconDestructive: {
        backgroundColor: 'rgba(239,68,68,0.1)',
    },
    menuContent: {
        flex: 1,
        marginLeft: 12,
    },
    menuTitle: {
        fontSize: 16,
        fontWeight: '500',
        color: '#fff',
    },
    menuTitleDestructive: {
        color: COLORS.red500,
    },
    menuSubtitle: {
        fontSize: 13,
        color: COLORS.gray500,
        marginTop: 2,
    },
    menuRight: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    badge: {
        backgroundColor: COLORS.red500,
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderRadius: 10,
        minWidth: 20,
        alignItems: 'center',
    },
    badgeText: {
        fontSize: 12,
        fontWeight: '600',
        color: '#fff',
    },
    appInfo: {
        alignItems: 'center',
        paddingVertical: 32,
    },
    appVersion: {
        fontSize: 12,
        color: COLORS.gray500,
    },
});

export default MoreHubScreen;
