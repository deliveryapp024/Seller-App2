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
    Percent,
    IndianRupee,
    ShoppingBasket,
    Eye,
    Star,
    Tag,
    Smartphone,
    ArrowRight,
} from 'lucide-react-native';

// Design tokens - Using #00e5ff as specified
const COLORS = {
    primary: '#00e5ff',
    backgroundDark: '#000000',
    surfaceDark: '#111111',
    surfaceDarker: '#0a0a0a',
    borderDark: '#27383a',
    textPrimary: '#ffffff',
    textSecondary: '#9ca3af',
    textMuted: '#6b7280',
    success: '#22c55e',
    white5: 'rgba(255,255,255,0.05)',
    white10: 'rgba(255,255,255,0.1)',
    white20: 'rgba(255,255,255,0.2)',
};

// Types
type DiscountType = 'percentage' | 'flat' | 'bogo';

const DISCOUNT_TYPES: { key: DiscountType; label: string; icon: React.ElementType }[] = [
    { key: 'percentage', label: 'Percentage Off', icon: Percent },
    { key: 'flat', label: 'Flat Amount', icon: IndianRupee },
    { key: 'bogo', label: 'BOGO', icon: ShoppingBasket },
];

export const ConfigureDiscountScreen: React.FC = () => {
    const navigation = useNavigation();
    const { colors, isDarkMode } = useTheme();
    const [selectedType, setSelectedType] = useState<DiscountType>('percentage');
    const [discountValue, setDiscountValue] = useState('20');
    const [minOrderValue, setMinOrderValue] = useState('199');

    return (
        <SafeAreaView style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity
                    style={styles.backButton}
                    onPress={() => navigation.goBack()}
                    activeOpacity={0.7}
                >
                    <ArrowLeft size={24} color="#fff" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Configure Discount</Text>
                <View style={styles.headerSpacer} />
            </View>

            {/* Page Indicators */}
            <View style={styles.indicators}>
                <View style={styles.indicatorDot} />
                <View style={[styles.indicatorBar, styles.indicatorActive]} />
                <View style={styles.indicatorDot} />
                <View style={styles.indicatorDot} />
            </View>

            <ScrollView
                style={styles.content}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.contentContainer}
            >
                {/* Discount Type Section */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Choose Discount Type</Text>
                    <View style={styles.discountTypeContainer}>
                        {DISCOUNT_TYPES.map((type) => {
                            const IconComponent = type.icon;
                            const isSelected = selectedType === type.key;
                            
                            return (
                                <TouchableOpacity
                                    key={type.key}
                                    style={[
                                        styles.typeChip,
                                        isSelected && styles.typeChipActive,
                                    ]}
                                    onPress={() => setSelectedType(type.key)}
                                    activeOpacity={0.8}
                                >
                                    <IconComponent
                                        size={18}
                                        color={isSelected ? COLORS.primary : COLORS.textSecondary}
                                    />
                                    <Text
                                        style={[
                                            styles.typeChipText,
                                            isSelected && styles.typeChipTextActive,
                                        ]}
                                    >
                                        {type.label}
                                    </Text>
                                </TouchableOpacity>
                            );
                        })}
                    </View>
                </View>

                {/* Input Fields */}
                <View style={styles.inputsSection}>
                    {/* Discount Value */}
                    <View style={styles.inputGroup}>
                        <Text style={styles.inputLabel}>Discount Value</Text>
                        <View style={styles.inputContainer}>
                            <TextInput
                                style={styles.input}
                                placeholder="0"
                                placeholderTextColor={COLORS.textMuted}
                                value={discountValue}
                                onChangeText={setDiscountValue}
                                keyboardType="numeric"
                            />
                            <Text style={styles.inputSuffix}>%</Text>
                        </View>
                    </View>

                    {/* Minimum Order Value */}
                    <View style={styles.inputGroup}>
                        <Text style={styles.inputLabel}>Minimum Order Value</Text>
                        <View style={styles.inputContainer}>
                            <Text style={styles.inputPrefix}>₹</Text>
                            <TextInput
                                style={[styles.input, styles.inputWithPrefix]}
                                placeholder="0"
                                placeholderTextColor={COLORS.textMuted}
                                value={minOrderValue}
                                onChangeText={setMinOrderValue}
                                keyboardType="numeric"
                            />
                        </View>
                        <Text style={styles.inputHint}>This offer applies to all items in the menu.</Text>
                    </View>
                </View>

                {/* Live Preview */}
                <View style={styles.previewSection}>
                    <View style={styles.previewHeader}>
                        <Eye size={18} color={COLORS.primary} />
                        <Text style={styles.previewTitle}>CUSTOMER PREVIEW</Text>
                    </View>

                    <View style={styles.previewCard}>
                        <View style={styles.previewDecoration} />
                        
                        <View style={styles.previewContent}>
                            <Image
                                source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAPJ0qlLDVHsOIkFeghQOz1InIqjH9PlCe3UIgcflj8CKhVjdiA_DozippZhoEweAgeOmg-waWkM5P_YZLjF9KO-fTkQcI_9CXXWWzPwmDnDSTFjqipZcGAS9LU4H2Hn22pQ1fvYFjouJatxww12o7sXVR6aG7Y11fNGKGBT80jCYE1LxOd--XJfV1PHcfuMi_pnDRzooBsnRFFeHbU9ImrbUHc9y6NaqIN1iWBkvGwELV5uQ3Kd1cbpDY3GYUe0NZwblUKLymsiwA' }}
                                style={styles.previewImage}
                            />

                            <View style={styles.previewInfo}>
                                <View style={styles.previewHeaderRow}>
                                    <Text style={styles.previewRestaurant}>The Burger Joint</Text>
                                    <View style={styles.ratingBadge}>
                                        <Text style={styles.ratingText}>4.2</Text>
                                        <Star size={10} color={COLORS.success} fill={COLORS.success} />
                                    </View>
                                </View>

                                <Text style={styles.previewCuisine}>American • Fast Food • $$</Text>

                                <View style={styles.previewOfferRow}>
                                    <View style={styles.offerBadge}>
                                        <Tag size={14} color={COLORS.primary} />
                                        <Text style={styles.offerText}>{discountValue}% OFF</Text>
                                    </View>
                                    <Text style={styles.offerLimit}>upto ₹120</Text>
                                </View>
                            </View>
                        </View>

                        <View style={styles.previewFooter}>
                            <Text style={styles.previewFooterText}>Preview as seen on iOS Delivery App</Text>
                            <Smartphone size={16} color={COLORS.textMuted} />
                        </View>
                    </View>
                </View>

                {/* Bottom Spacer */}
                <View style={styles.bottomSpacer} />
            </ScrollView>

            {/* Sticky Footer */}
            <View style={styles.footer}>
                <TouchableOpacity
                    style={styles.nextButton}
                    onPress={() => navigation.navigate('LaunchDiscountScreen' as never)}
                    activeOpacity={0.8}
                >
                    <Text style={styles.nextButtonText}>Next Step</Text>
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
        paddingTop: 12,
        paddingBottom: 8,
        backgroundColor: COLORS.backgroundDark,
    },
    backButton: {
        width: 48,
        height: 48,
        borderRadius: 24,
        justifyContent: 'center',
        alignItems: 'center',
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#fff',
        flex: 1,
        textAlign: 'center',
        marginRight: 48,
    },
    headerSpacer: {
        width: 48,
    },
    indicators: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 12,
        paddingVertical: 16,
    },
    indicatorDot: {
        width: 6,
        height: 6,
        borderRadius: 3,
        backgroundColor: '#3a5255',
    },
    indicatorBar: {
        width: 32,
        height: 6,
        borderRadius: 3,
        backgroundColor: '#3a5255',
    },
    indicatorActive: {
        backgroundColor: COLORS.primary,
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.5,
        shadowRadius: 10,
        elevation: 4,
    },
    content: {
        flex: 1,
    },
    contentContainer: {
        paddingHorizontal: 20,
        paddingBottom: 120,
    },
    section: {
        marginBottom: 24,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#fff',
        marginBottom: 12,
    },
    discountTypeContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 12,
    },
    typeChip: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 20,
        backgroundColor: COLORS.surfaceDark,
        borderWidth: 1,
        borderColor: COLORS.borderDark,
    },
    typeChipActive: {
        backgroundColor: `${COLORS.primary}10`,
        borderColor: COLORS.primary,
    },
    typeChipText: {
        fontSize: 14,
        fontWeight: '500',
        color: COLORS.textSecondary,
    },
    typeChipTextActive: {
        color: COLORS.primary,
        fontWeight: '600',
    },
    inputsSection: {
        gap: 24,
        marginBottom: 32,
    },
    inputGroup: {
        gap: 8,
    },
    inputLabel: {
        fontSize: 14,
        fontWeight: '500',
        color: COLORS.textSecondary,
        marginLeft: 4,
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.surfaceDark,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: COLORS.borderDark,
        height: 64,
        paddingHorizontal: 20,
    },
    input: {
        flex: 1,
        color: '#fff',
        fontSize: 20,
        fontWeight: '500',
        paddingVertical: 16,
    },
    inputWithPrefix: {
        paddingLeft: 8,
    },
    inputPrefix: {
        fontSize: 20,
        fontWeight: '700',
        color: COLORS.textSecondary,
    },
    inputSuffix: {
        fontSize: 20,
        fontWeight: '700',
        color: COLORS.textSecondary,
    },
    inputHint: {
        fontSize: 12,
        color: COLORS.textMuted,
        marginTop: 4,
        marginLeft: 4,
    },
    previewSection: {
        marginBottom: 16,
    },
    previewHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        marginBottom: 12,
    },
    previewTitle: {
        fontSize: 14,
        fontWeight: '600',
        color: COLORS.textSecondary,
        letterSpacing: 0.5,
    },
    previewCard: {
        backgroundColor: COLORS.surfaceDark,
        borderRadius: 16,
        padding: 16,
        borderWidth: 1,
        borderColor: COLORS.borderDark,
        overflow: 'hidden',
        position: 'relative',
    },
    previewDecoration: {
        position: 'absolute',
        top: -40,
        right: -40,
        width: 128,
        height: 128,
        borderRadius: 64,
        backgroundColor: `${COLORS.primary}05`,
    },
    previewContent: {
        flexDirection: 'row',
        gap: 16,
        marginBottom: 12,
    },
    previewImage: {
        width: 80,
        height: 80,
        borderRadius: 12,
        opacity: 0.8,
    },
    previewInfo: {
        flex: 1,
        gap: 4,
    },
    previewHeaderRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    previewRestaurant: {
        fontSize: 16,
        fontWeight: '700',
        color: '#fff',
    },
    ratingBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
        paddingHorizontal: 6,
        paddingVertical: 2,
        borderRadius: 4,
        backgroundColor: `${COLORS.success}20`,
        borderWidth: 1,
        borderColor: `${COLORS.success}30`,
    },
    ratingText: {
        fontSize: 12,
        fontWeight: '700',
        color: COLORS.success,
    },
    previewCuisine: {
        fontSize: 12,
        color: COLORS.textMuted,
    },
    previewOfferRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        marginTop: 4,
    },
    offerBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 6,
        backgroundColor: `${COLORS.primary}20`,
        borderWidth: 1,
        borderColor: `${COLORS.primary}30`,
    },
    offerText: {
        fontSize: 12,
        fontWeight: '700',
        color: COLORS.primary,
        letterSpacing: 0.5,
    },
    offerLimit: {
        fontSize: 10,
        color: COLORS.textSecondary,
    },
    previewFooter: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingTop: 12,
        borderTopWidth: 1,
        borderTopColor: COLORS.white5,
    },
    previewFooterText: {
        fontSize: 10,
        color: COLORS.textMuted,
    },
    bottomSpacer: {
        height: 20,
    },
    footer: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        padding: 20,
        paddingTop: 40,
        backgroundColor: `${COLORS.backgroundDark}F2`,
    },
    nextButton: {
        backgroundColor: COLORS.primary,
        borderRadius: 28,
        height: 56,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.4,
        shadowRadius: 20,
        elevation: 8,
    },
    nextButtonText: {
        fontSize: 18,
        fontWeight: '700',
        color: '#000',
    },
});

export default ConfigureDiscountScreen;
