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
import { useTheme } from '../../../hooks/useTheme';
import {
    ArrowLeft,
    Search,
    Edit3,
    Plus,
} from 'lucide-react-native';

// Design tokens
const COLORS = {
    primary: '#00e5ff',
    backgroundDark: '#000000',
    surfaceDark: '#121212',
    borderDark: '#333333',
    gray400: '#9ca3af',
    gray500: '#6b7280',
    green500: '#22c55e',
    red500: '#ef4444',
    red400: '#f87171',
    white5: 'rgba(255,255,255,0.05)',
    white10: 'rgba(255,255,255,0.1)',
};

// Mock menu data
const MOCK_CATEGORIES = ['All', 'Starters', 'Mains', 'Desserts', 'Beverages'];

const MOCK_MENU_ITEMS = [
    {
        category: 'Starters',
        items: [
            { id: '1', name: 'Paneer Butter Masala', price: 240, isVeg: true, isAvailable: true },
            { id: '2', name: 'Chicken Tikka', price: 320, isVeg: false, isAvailable: true },
            { id: '3', name: 'Crispy Corn', price: 190, isVeg: true, isAvailable: false },
            { id: '4', name: 'Mushroom Tikka', price: 260, isVeg: true, isAvailable: true },
        ],
    },
    {
        category: 'Main Course',
        items: [
            { id: '5', name: 'Butter Chicken', price: 350, isVeg: false, isAvailable: true },
            { id: '6', name: 'Dal Makhani', price: 280, isVeg: true, isAvailable: true },
        ],
    },
];

export const MenuScreen: React.FC = () => {
    const { colors, isDarkMode } = useTheme();
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [searchQuery, setSearchQuery] = useState('');
    const [menuItems, setMenuItems] = useState(MOCK_MENU_ITEMS);

    const bgColor = COLORS.backgroundDark;
    const cardColor = COLORS.surfaceDark;

    const toggleItemAvailability = (categoryIndex: number, itemIndex: number) => {
        const newMenuItems = [...menuItems];
        newMenuItems[categoryIndex].items[itemIndex].isAvailable =
            !newMenuItems[categoryIndex].items[itemIndex].isAvailable;
        setMenuItems(newMenuItems);
    };

    const VegIcon = () => (
        <View style={styles.vegIcon}>
            <View style={styles.vegDot} />
        </View>
    );

    const NonVegIcon = () => (
        <View style={styles.nonVegIcon}>
            <View style={styles.nonVegTriangle} />
        </View>
    );

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: bgColor }]}>
            {/* Header */}
            <View style={[styles.header, { borderBottomColor: COLORS.borderDark }]}>
                {/* Top Bar */}
                <View style={styles.topBar}>
                    <TouchableOpacity style={styles.backBtn}>
                        <ArrowLeft size={24} color="#fff" />
                    </TouchableOpacity>
                    <Text style={styles.title}>Menu Management</Text>
                    <View style={{ width: 40 }} />
                </View>

                {/* Search Bar */}
                <View style={styles.searchContainer}>
                    <View style={[styles.searchBar, { backgroundColor: cardColor, borderColor: COLORS.borderDark }]}>
                        <Search size={20} color={COLORS.gray400} />
                        <TextInput
                            style={styles.searchInput}
                            placeholder="Search for a dish..."
                            placeholderTextColor={COLORS.gray400}
                            value={searchQuery}
                            onChangeText={setSearchQuery}
                        />
                    </View>
                </View>

                {/* Category Chips */}
                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.categoryChips}
                >
                    {MOCK_CATEGORIES.map((cat) => (
                        <TouchableOpacity
                            key={cat}
                            style={[
                                styles.chip,
                                selectedCategory === cat ? styles.chipActive : styles.chipInactive,
                                { backgroundColor: selectedCategory === cat ? COLORS.primary : cardColor }
                            ]}
                            onPress={() => setSelectedCategory(cat)}
                        >
                            <Text style={[
                                styles.chipText,
                                selectedCategory === cat ? styles.chipTextActive : styles.chipTextInactive
                            ]}>
                                {cat}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </ScrollView>
            </View>

            {/* Menu List */}
            <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
                {menuItems.map((section, sectionIndex) => (
                    <View key={section.category} style={styles.section}>
                        {/* Section Header */}
                        <View style={styles.sectionHeader}>
                            <Text style={styles.sectionTitle}>{section.category}</Text>
                            <View style={[styles.itemCountBadge, { backgroundColor: cardColor }]}>
                                <Text style={styles.itemCountText}>{section.items.length} items</Text>
                            </View>
                        </View>

                        {/* Items */}
                        {section.items.map((item, itemIndex) => (
                            <View
                                key={item.id}
                                style={[
                                    styles.menuItem,
                                    { borderBottomColor: COLORS.borderDark }
                                ]}
                            >
                                <View style={[
                                    styles.itemContent,
                                    !item.isAvailable && styles.itemContentDisabled
                                ]}>
                                    {/* Veg/Non-Veg Icon */}
                                    <View style={styles.vegIconContainer}>
                                        {item.isVeg ? <VegIcon /> : <NonVegIcon />}
                                    </View>

                                    {/* Item Details */}
                                    <View style={styles.itemDetails}>
                                        <Text style={styles.itemName}>{item.name}</Text>
                                        <Text style={styles.itemPrice}>₹{item.price}</Text>
                                        {!item.isAvailable && (
                                            <Text style={styles.outOfStock}>OUT OF STOCK</Text>
                                        )}
                                    </View>
                                </View>

                                {/* Actions */}
                                <View style={styles.itemActions}>
                                    <TouchableOpacity style={styles.editBtn}>
                                        <Edit3 size={18} color={item.isAvailable ? COLORS.primary : COLORS.gray500} />
                                    </TouchableOpacity>

                                    {/* Toggle */}
                                    <Switch
                                        value={item.isAvailable}
                                        onValueChange={() => toggleItemAvailability(sectionIndex, itemIndex)}
                                        trackColor={{ false: '#374151', true: COLORS.primary }}
                                        thumbColor="#fff"
                                        style={styles.toggle}
                                    />
                                </View>
                            </View>
                        ))}
                    </View>
                ))}

                <View style={{ height: 100 }} />
            </ScrollView>

            {/* FAB */}
            <TouchableOpacity style={styles.fab}>
                <Plus size={28} color="#000" />
            </TouchableOpacity>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    header: {
        borderBottomWidth: 1,
        paddingBottom: 8,
    },
    topBar: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        paddingVertical: 12,
    },
    backBtn: {
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
    },
    title: {
        fontSize: 20,
        fontWeight: '700',
        color: '#fff',
        textAlign: 'center',
    },
    searchContainer: {
        paddingHorizontal: 16,
        paddingBottom: 8,
    },
    searchBar: {
        flexDirection: 'row',
        alignItems: 'center',
        height: 48,
        borderRadius: 24,
        paddingHorizontal: 16,
        borderWidth: 1,
        gap: 12,
    },
    searchInput: {
        flex: 1,
        fontSize: 16,
        color: '#fff',
    },
    categoryChips: {
        flexDirection: 'row',
        paddingHorizontal: 16,
        paddingVertical: 8,
        gap: 12,
    },
    chip: {
        height: 36,
        paddingHorizontal: 20,
        borderRadius: 18,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: 'transparent',
    },
    chipActive: {
        // backgroundColor set dynamically
    },
    chipInactive: {
        borderColor: COLORS.borderDark,
    },
    chipText: {
        fontSize: 14,
        fontWeight: '600',
    },
    chipTextActive: {
        color: '#000',
    },
    chipTextInactive: {
        color: COLORS.gray400,
    },
    content: {
        flex: 1,
    },
    section: {
        marginTop: 8,
    },
    sectionHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        paddingVertical: 12,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#fff',
    },
    itemCountBadge: {
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 6,
    },
    itemCountText: {
        fontSize: 12,
        fontWeight: '500',
        color: COLORS.gray400,
    },
    menuItem: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        paddingVertical: 16,
        borderBottomWidth: 1,
    },
    itemContent: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        flex: 1,
        gap: 12,
    },
    itemContentDisabled: {
        opacity: 0.6,
    },
    vegIconContainer: {
        marginTop: 4,
    },
    vegIcon: {
        width: 16,
        height: 16,
        borderWidth: 2,
        borderColor: COLORS.green500,
        borderRadius: 4,
        justifyContent: 'center',
        alignItems: 'center',
    },
    vegDot: {
        width: 6,
        height: 6,
        borderRadius: 3,
        backgroundColor: COLORS.green500,
    },
    nonVegIcon: {
        width: 16,
        height: 16,
        borderWidth: 2,
        borderColor: COLORS.red500,
        borderRadius: 4,
        justifyContent: 'center',
        alignItems: 'center',
    },
    nonVegTriangle: {
        width: 0,
        height: 0,
        borderLeftWidth: 3,
        borderRightWidth: 3,
        borderTopWidth: 6,
        borderLeftColor: 'transparent',
        borderRightColor: 'transparent',
        borderTopColor: COLORS.red500,
    },
    itemDetails: {
        flex: 1,
    },
    itemName: {
        fontSize: 16,
        fontWeight: '600',
        color: '#fff',
        marginBottom: 4,
    },
    itemPrice: {
        fontSize: 14,
        fontWeight: '500',
        color: COLORS.gray400,
    },
    outOfStock: {
        fontSize: 12,
        fontWeight: '700',
        color: COLORS.red400,
        marginTop: 4,
    },
    itemActions: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 16,
    },
    editBtn: {
        padding: 8,
    },
    toggle: {
        transform: [{ scaleX: 1.1 }, { scaleY: 1.1 }],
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
        shadowOpacity: 0.5,
        shadowRadius: 14,
        elevation: 8,
    },
});

export default MenuScreen;
