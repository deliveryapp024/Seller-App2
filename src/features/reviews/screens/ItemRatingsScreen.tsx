import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    TextInput,
    Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '../../../hooks/useTheme';
import {
    ArrowLeft,
    SlidersHorizontal,
    Search,
    AlertTriangle,
    Sparkles,
    Star,
    StarHalf,
    TrendingDown,
    Plus,
} from 'lucide-react-native';

// Design tokens
const COLORS = {
    primary: '#00e5ff',
    amber: '#FFAB00',
    backgroundDark: '#000000',
    surfaceDark: '#121212',
    textPrimary: '#ffffff',
    textSecondary: '#9ca3af',
    textMuted: '#6b7280',
    white5: 'rgba(255,255,255,0.05)',
    white10: 'rgba(255,255,255,0.1)',
};

// Types
type FilterType = 'attention' | 'top' | 'new' | 'all';
type ItemStatus = 'excellent' | 'action' | 'top_rated' | 'good' | 'dropping';

interface MenuItem {
    id: string;
    name: string;
    image: string;
    category: string;
    mentions: number;
    rating: number;
    status: ItemStatus;
    needsAttention?: boolean;
}

// Mock data
const FILTER_CHIPS: { key: FilterType; label: string; icon: string; count?: number }[] = [
    { key: 'attention', label: 'Needs Attention', icon: 'warning', count: 3 },
    { key: 'top', label: 'Top Rated', icon: 'spark' },
    { key: 'new', label: 'New Items', icon: 'new' },
    { key: 'all', label: 'All Items', icon: 'all' },
];

const MOCK_MENU_ITEMS: MenuItem[] = [
    {
        id: '1',
        name: 'Truffle Fries',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD-V7Dg3_L77w9uytJdVS0-eQOfVhsJLBDipenRzez9N33WGmfYYAa0qkAvLtTydX0BMXVrN1ll2BuyYMc25ep_ma7Siw7D0549pVwUwCPq8hd04Xg84SuNefN_5DiF_VWa4PXShTvNKLZ5dOoGRKXZcoeXBgp3j-m9Fx93b8YjxQfAmYA3aBvvbgVF5t6ibtw_tFfAQJGWS_Tay9T773456ccyUQS1sULmdXvjYXPmtbWtUZ8ubsZew5fdicdmVpfyRv63CsV7ysc',
        category: 'Appetizer',
        mentions: 124,
        rating: 4.8,
        status: 'excellent',
    },
    {
        id: '2',
        name: 'Vegan Mushroom Burger',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC6DV8pI_BdaWsgIxqo5fl7v05AzimojlbBRAM_P76BbWmIu0jAurU_igSUEB0n6tAFUWUU5ImxQ59dcQCSKYzy_dSEbSrm6qlFnT7edetDYiGumzp4M5ngjFuF_qvdOSEerweA9N4aSSi6yYZnJaThIA02memaNb3xHQZfUBCprSmGtcc3KWLaNSEjKgTS8-B3VtTLXvbiFDSDi7yMTizpdjo42nJRUde7QGUnEfF0m_kuYa88Ag_m-4epSuSa7fKu4J7f-Sb2b2w',
        category: 'Main Course',
        mentions: 12,
        rating: 2.4,
        status: 'action',
        needsAttention: true,
    },
    {
        id: '3',
        name: 'Spicy Tuna Roll',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDQC13kXaS2dqlM1euLoA4l-sXTHYqF8aHog7FR5E1aRCPlGUprVuoyqrhc1XItEwq--rt1eVpEhBBC52obYam73tYrZA4MUKUSmiQiq0r0h881AzxAVg157W6eVPQRqAce1v85UXWMbVx7gzBa6MEEry-9OHR0jwUCCJgZNqa5FpEJf830G_mSJCBo48rSRHNkOgx60Pvuinr2UPfDXnvV60EgFG5_i2R0Sqp_nqttcKmQrKHsBbMGwxZElgPPgJybLPp9MR4qAHA',
        category: 'Sushi',
        mentions: 89,
        rating: 4.9,
        status: 'top_rated',
    },
    {
        id: '4',
        name: 'Classic Caesar',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuABNq4cidLGJNNSmqT7jqXSJNg_JHvNDTFsqi_vsOmZhbCZdsq8O7CajvHCl-trbNOQK5DpiRmZ1imsvqT5kc5uOoqSNlq1N_GKlJTgUPBohaIc9mlJqtMKv7sBfpf2CONQqInP136gY2DZXwVsjdphrNdI5SWVfWtAEkDcfRbivFMo5iyqOuS1qSzCvJe1kxxFDdqWy0Jr1A8WwRhBpHSrLshFsQeDrZpc0zjayzC2yQk6Goij20E-SL_73_Kf3yyPv_MzaRUtJ2g',
        category: 'Salads',
        mentions: 56,
        rating: 4.2,
        status: 'good',
    },
    {
        id: '5',
        name: 'Tomato Basil Soup',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDLZlTQtpF2Fej8uDSZF6QHqTfTw7ncf72fNn1fo-6T7QaHWR4WiluOW6i0UdM51nSvEQJE8KBx_c7wEh-TLyDFG4Nk_g580jq_-zc_bf6Gj-B2EhS4_L4DhgCMXtvg2zeLiiPzSy4tqjLYinU3wX3tOMoeBf5WCF_pxXBMV7JGCQifd8xV5KHKWbvFKjXZvpKFdHkZddeARaWM0dyTXTVwJ73WvXoAeOXeRCKis0O7kX-RZYyffSpTIiBDMVpiwUAVjMCoDzIDEQI',
        category: 'Starters',
        mentions: 23,
        rating: 2.8,
        status: 'dropping',
        needsAttention: true,
    },
    {
        id: '6',
        name: 'Grilled Atlantic Salmon',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB6PQc_Ntvrl0YYdBkvHGdY4cQN0Q-JiZif8xBOWid7v9EfwWGxAykRynysVfi-ZwEwN7gDYjIo_xLudVF2cgQ2aL7i_KkfH_27gXH8ZkrVSxe2E-M_RgX4NS1nhtVV3t76gsNBvzRCAmLaqNjEbK1FlIrouBTCzu0kWUI_LxP7GYTq_K5AvcvrvLRbYrubHrKSn6mumpCGSgFeq9K8ycKCSURKZfrOV7QIsT-hd3sq0FNYoisXVwMqrqa-05CqhwuiFxmiBOEQswQ',
        category: 'Seafood',
        mentions: 41,
        rating: 4.4,
        status: 'good',
    },
];

// Status configuration
const STATUS_CONFIG = {
    excellent: {
        color: COLORS.primary,
        bgColor: `${COLORS.primary}10`,
        label: 'EXCELLENT',
        icon: Star,
    },
    action: {
        color: COLORS.amber,
        bgColor: `${COLORS.amber}10`,
        label: 'ACTION',
        icon: AlertTriangle,
    },
    top_rated: {
        color: COLORS.primary,
        bgColor: `${COLORS.primary}10`,
        label: 'TOP RATED',
        icon: Star,
    },
    good: {
        color: COLORS.textSecondary,
        bgColor: COLORS.white10,
        label: 'GOOD',
        icon: Star,
    },
    dropping: {
        color: COLORS.amber,
        bgColor: `${COLORS.amber}10`,
        label: 'DROPPING',
        icon: TrendingDown,
    },
};

export const ItemRatingsScreen: React.FC = () => {
    const navigation = useNavigation();
    const { colors, isDarkMode } = useTheme();
    const [activeFilter, setActiveFilter] = useState<FilterType>('attention');
    const [searchQuery, setSearchQuery] = useState('');

    const renderMenuItem = (item: MenuItem) => {
        const statusConfig = STATUS_CONFIG[item.status];
        const StatusIcon = statusConfig.icon;

        return (
            <TouchableOpacity
                key={item.id}
                style={[
                    styles.menuItemCard,
                    item.needsAttention && styles.menuItemCardWarning,
                ]}
                activeOpacity={0.8}
            >
                {item.needsAttention && <View style={styles.warningStrip} />}

                <View style={styles.menuItemContent}>
                    <Image source={{ uri: item.image }} style={styles.itemImage} />

                    <View style={styles.itemInfo}>
                        <Text style={styles.itemName} numberOfLines={1}>{item.name}</Text>
                        <View style={styles.itemMeta}>
                            <Text style={styles.itemCategory}>{item.category}</Text>
                            <View style={styles.metaDot} />
                            <Text style={styles.itemMentions}>{item.mentions} mentions</Text>
                        </View>
                    </View>
                </View>

                <View style={styles.ratingSection}>
                    <View style={[styles.ratingBadge, { backgroundColor: statusConfig.bgColor }]}>
                        <Text style={[styles.ratingText, { color: statusConfig.color }]}>
                            {item.rating}
                        </Text>
                        <StatusIcon size={14} color={statusConfig.color} fill={statusConfig.color} />
                    </View>
                    <View style={styles.statusRow}>
                        {item.status === 'action' && (
                            <AlertTriangle size={12} color={COLORS.amber} />
                        )}
                        {item.status === 'dropping' && (
                            <TrendingDown size={12} color={COLORS.amber} />
                        )}
                        <Text style={[styles.statusLabel, { color: statusConfig.color }]}>
                            {statusConfig.label}
                        </Text>
                    </View>
                </View>
            </TouchableOpacity>
        );
    };

    return (
        <SafeAreaView style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <View style={styles.headerLeft}>
                    <TouchableOpacity
                        style={styles.backButton}
                        onPress={() => navigation.goBack()}
                        activeOpacity={0.7}
                    >
                        <ArrowLeft size={24} color="#fff" />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>Item Ratings</Text>
                </View>
                <TouchableOpacity style={styles.sortButton} activeOpacity={0.7}>
                    <SlidersHorizontal size={24} color="#fff" />
                </TouchableOpacity>
            </View>

            <ScrollView
                style={styles.content}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.contentContainer}
            >
                {/* Search Bar */}
                <View style={styles.searchContainer}>
                    <View style={styles.searchIcon}>
                        <Search size={20} color={COLORS.textMuted} />
                    </View>
                    <TextInput
                        style={styles.searchInput}
                        placeholder="Search menu items..."
                        placeholderTextColor={COLORS.textMuted}
                        value={searchQuery}
                        onChangeText={setSearchQuery}
                    />
                </View>

                {/* Filter Chips */}
                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.filterChipsContainer}
                >
                    {FILTER_CHIPS.map((chip) => (
                        <TouchableOpacity
                            key={chip.key}
                            style={[
                                styles.filterChip,
                                activeFilter === chip.key && styles.filterChipActive,
                            ]}
                            onPress={() => setActiveFilter(chip.key)}
                            activeOpacity={0.8}
                        >
                            {chip.key === 'attention' && (
                                <AlertTriangle size={18} color={COLORS.amber} />
                            )}
                            {chip.key === 'top' && (
                                <Sparkles size={18} color={COLORS.primary} />
                            )}
                            <Text
                                style={[
                                    styles.filterChipText,
                                    activeFilter === chip.key && styles.filterChipTextActive,
                                    chip.key === 'attention' && styles.filterChipTextWarning,
                                ]}
                            >
                                {chip.label}
                                {chip.count && ` (${chip.count})`}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </ScrollView>

                {/* Section Title */}
                <Text style={styles.sectionTitle}>Menu Performance</Text>

                {/* Menu Items List */}
                <View style={styles.menuList}>
                    {MOCK_MENU_ITEMS.map(renderMenuItem)}
                </View>

                {/* Bottom Spacer */}
                <View style={styles.bottomSpacer} />
            </ScrollView>

            {/* Floating Action Button */}
            <TouchableOpacity style={styles.fab} activeOpacity={0.8}>
                <Plus size={28} color="#000" />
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
        paddingVertical: 12,
        backgroundColor: `${COLORS.backgroundDark}E6`,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.white10,
    },
    headerLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    backButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#fff',
    },
    sortButton: {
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
        padding: 16,
        paddingBottom: 100,
    },
    searchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.surfaceDark,
        borderRadius: 24,
        borderWidth: 1,
        borderColor: COLORS.white10,
        height: 48,
        marginBottom: 16,
    },
    searchIcon: {
        paddingHorizontal: 16,
    },
    searchInput: {
        flex: 1,
        color: '#fff',
        fontSize: 16,
        paddingVertical: 12,
        paddingRight: 16,
    },
    filterChipsContainer: {
        flexDirection: 'row',
        gap: 10,
        marginBottom: 20,
    },
    filterChip: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 20,
        backgroundColor: COLORS.surfaceDark,
        borderWidth: 1,
        borderColor: COLORS.white10,
    },
    filterChipActive: {
        backgroundColor: `${COLORS.amber}10`,
        borderColor: `${COLORS.amber}50`,
    },
    filterChipText: {
        fontSize: 14,
        fontWeight: '500',
        color: '#fff',
    },
    filterChipTextActive: {
        color: COLORS.amber,
        fontWeight: '600',
    },
    filterChipTextWarning: {
        color: COLORS.amber,
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: '#fff',
        marginBottom: 12,
    },
    menuList: {
        gap: 12,
    },
    menuItemCard: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: COLORS.surfaceDark,
        borderRadius: 16,
        padding: 12,
        paddingRight: 16,
        borderWidth: 1,
        borderColor: COLORS.white5,
        overflow: 'hidden',
    },
    menuItemCardWarning: {
        borderColor: `${COLORS.amber}30`,
    },
    warningStrip: {
        position: 'absolute',
        left: 0,
        top: 0,
        bottom: 0,
        width: 3,
        backgroundColor: COLORS.amber,
    },
    menuItemContent: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 16,
        flex: 1,
    },
    itemImage: {
        width: 64,
        height: 64,
        borderRadius: 12,
    },
    itemInfo: {
        flex: 1,
    },
    itemName: {
        fontSize: 16,
        fontWeight: '700',
        color: '#fff',
        marginBottom: 4,
    },
    itemMeta: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },
    itemCategory: {
        fontSize: 12,
        color: COLORS.textSecondary,
    },
    metaDot: {
        width: 4,
        height: 4,
        borderRadius: 2,
        backgroundColor: COLORS.textMuted,
    },
    itemMentions: {
        fontSize: 12,
        color: COLORS.textSecondary,
    },
    ratingSection: {
        alignItems: 'flex-end',
        gap: 4,
    },
    ratingBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 8,
    },
    ratingText: {
        fontSize: 16,
        fontWeight: '700',
    },
    statusRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
    },
    statusLabel: {
        fontSize: 10,
        fontWeight: '600',
        letterSpacing: 0.5,
    },
    bottomSpacer: {
        height: 80,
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

export default ItemRatingsScreen;
