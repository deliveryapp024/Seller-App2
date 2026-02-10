import React, { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    ScrollView,
    KeyboardAvoidingView,
    Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useTheme } from '../../../hooks/useTheme';

type OnboardingStackParamList = {
    OutletDetails: undefined;
    LocationSetup: { outletData: OutletData };
    BankTax: undefined;
    CreateCategory: undefined;
    AddMenuItem: undefined;
    Success: undefined;
};

type OutletDetailsNavigationProp = NativeStackNavigationProp<
    OnboardingStackParamList,
    'OutletDetails'
>;

interface OutletData {
    restaurantName: string;
    businessType: string;
    cuisines: string[];
    ownerName: string;
    email: string;
}

const BUSINESS_TYPES = [
    { value: 'restaurant', label: 'Restaurant' },
    { value: 'cloud_kitchen', label: 'Cloud Kitchen' },
    { value: 'cafe', label: 'Cafe' },
    { value: 'bakery', label: 'Bakery' },
];

const CUISINES = [
    'North Indian',
    'South Indian',
    'Chinese',
    'Italian',
    'Fast Food',
    'Desserts',
    'Street Food',
    'Continental',
    'Mexican',
    'Thai',
];

export const OutletDetailsScreen: React.FC = () => {
    const navigation = useNavigation<OutletDetailsNavigationProp>();
    const { colors, isDarkMode } = useTheme();

    const [restaurantName, setRestaurantName] = useState('');
    const [businessType, setBusinessType] = useState('');
    const [selectedCuisines, setSelectedCuisines] = useState<string[]>([]);
    const [ownerName, setOwnerName] = useState('');
    const [email, setEmail] = useState('');
    const [showBusinessPicker, setShowBusinessPicker] = useState(false);

    const toggleCuisine = (cuisine: string) => {
        setSelectedCuisines(prev =>
            prev.includes(cuisine)
                ? prev.filter(c => c !== cuisine)
                : [...prev, cuisine]
        );
    };

    const isFormValid = restaurantName && businessType && ownerName;

    const handleNext = () => {
        navigation.navigate('LocationSetup', {
            outletData: {
                restaurantName,
                businessType,
                cuisines: selectedCuisines,
                ownerName,
                email,
            },
        });
    };

    // Step indicator
    const currentStep = 3;
    const totalSteps = 8;

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
            {/* Header */}
            <View style={[styles.header, { backgroundColor: colors.background }]}>
                <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
                    <Text style={[styles.backIcon, { color: colors.text }]}>‹</Text>
                </TouchableOpacity>
                <Text style={[styles.headerTitle, { color: colors.text }]}>
                    Outlet Registration
                </Text>
                <View style={styles.headerSpacer} />
            </View>

            {/* Step Indicator */}
            <View style={styles.stepIndicator}>
                {Array.from({ length: totalSteps }).map((_, index) => (
                    <View
                        key={index}
                        style={[
                            index < currentStep ? styles.stepActive : styles.stepInactive,
                            index < currentStep && {
                                backgroundColor: colors.primary,
                                shadowColor: colors.primary,
                            },
                            index >= currentStep && { backgroundColor: isDarkMode ? '#1A1A1A' : '#E5E5E5' },
                        ]}
                    />
                ))}
            </View>

            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : undefined}
                style={styles.flex}>
                <ScrollView
                    style={styles.flex}
                    contentContainerStyle={styles.scrollContent}
                    showsVerticalScrollIndicator={false}>

                    {/* Section Title */}
                    <View style={styles.titleSection}>
                        <Text style={[styles.title, { color: colors.text }]}>
                            Outlet Basic Details & Type
                        </Text>
                        <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
                            Step {currentStep} of {totalSteps}: Tell us about your business to get started.
                        </Text>
                    </View>

                    {/* Form Fields */}
                    <View style={styles.formSection}>
                        {/* Restaurant Name */}
                        <View style={styles.inputGroup}>
                            <Text style={[styles.label, { color: colors.text }]}>
                                Restaurant Name
                            </Text>
                            <TextInput
                                style={[
                                    styles.input,
                                    {
                                        backgroundColor: isDarkMode ? '#121212' : '#F5F5F5',
                                        borderColor: isDarkMode ? '#1A1A1A' : '#E5E5E5',
                                        color: colors.text,
                                    },
                                ]}
                                placeholder="e.g., The Golden Grill"
                                placeholderTextColor={colors.textMuted}
                                value={restaurantName}
                                onChangeText={setRestaurantName}
                            />
                        </View>

                        {/* Business Type */}
                        <View style={styles.inputGroup}>
                            <Text style={[styles.label, { color: colors.text }]}>
                                Business Type <Text style={{ color: colors.primary }}>*</Text>
                            </Text>
                            <TouchableOpacity
                                style={[
                                    styles.select,
                                    {
                                        backgroundColor: isDarkMode ? '#121212' : '#F5F5F5',
                                        borderColor: isDarkMode ? '#1A1A1A' : '#E5E5E5',
                                    },
                                ]}
                                onPress={() => setShowBusinessPicker(!showBusinessPicker)}>
                                <Text
                                    style={[
                                        styles.selectText,
                                        { color: businessType ? colors.text : colors.textMuted },
                                    ]}>
                                    {businessType
                                        ? BUSINESS_TYPES.find(b => b.value === businessType)?.label
                                        : 'Select business type'}
                                </Text>
                                <Text style={{ color: colors.text }}>▾</Text>
                            </TouchableOpacity>

                            {/* Business Type Picker */}
                            {showBusinessPicker && (
                                <View style={[styles.picker, {
                                    backgroundColor: isDarkMode ? '#121212' : '#F5F5F5',
                                    borderColor: isDarkMode ? '#1A1A1A' : '#E5E5E5',
                                }]}>
                                    {BUSINESS_TYPES.map(type => (
                                        <TouchableOpacity
                                            key={type.value}
                                            style={[
                                                styles.pickerItem,
                                                businessType === type.value && { backgroundColor: colors.primary + '20' },
                                            ]}
                                            onPress={() => {
                                                setBusinessType(type.value);
                                                setShowBusinessPicker(false);
                                            }}>
                                            <Text style={[styles.pickerItemText, { color: colors.text }]}>
                                                {type.label}
                                            </Text>
                                        </TouchableOpacity>
                                    ))}
                                </View>
                            )}
                        </View>

                        {/* Cuisines */}
                        <View style={styles.inputGroup}>
                            <Text style={[styles.label, { color: colors.text }]}>
                                Primary Cuisine
                            </Text>
                            <View style={styles.chipContainer}>
                                {CUISINES.slice(0, 6).map(cuisine => (
                                    <TouchableOpacity
                                        key={cuisine}
                                        style={[
                                            styles.chip,
                                            selectedCuisines.includes(cuisine)
                                                ? {
                                                    backgroundColor: colors.primary + '15',
                                                    borderColor: colors.primary,
                                                }
                                                : {
                                                    backgroundColor: isDarkMode ? '#121212' : '#F5F5F5',
                                                    borderColor: isDarkMode ? '#1A1A1A' : '#E5E5E5',
                                                },
                                        ]}
                                        onPress={() => toggleCuisine(cuisine)}>
                                        <Text
                                            style={[
                                                styles.chipText,
                                                {
                                                    color: selectedCuisines.includes(cuisine)
                                                        ? colors.primary
                                                        : colors.text,
                                                },
                                            ]}>
                                            {cuisine}
                                        </Text>
                                    </TouchableOpacity>
                                ))}
                                <TouchableOpacity
                                    style={[
                                        styles.chip,
                                        {
                                            backgroundColor: isDarkMode ? '#121212' : '#F5F5F5',
                                            borderColor: isDarkMode ? '#1A1A1A' : '#E5E5E5',
                                        },
                                    ]}>
                                    <Text style={[styles.chipText, { color: colors.text }]}>
                                        + More
                                    </Text>
                                </TouchableOpacity>
                            </View>
                        </View>

                        {/* Owner Name */}
                        <View style={styles.inputGroup}>
                            <Text style={[styles.label, { color: colors.text }]}>
                                Owner Name
                            </Text>
                            <TextInput
                                style={[
                                    styles.input,
                                    {
                                        backgroundColor: isDarkMode ? '#121212' : '#F5F5F5',
                                        borderColor: isDarkMode ? '#1A1A1A' : '#E5E5E5',
                                        color: colors.text,
                                    },
                                ]}
                                placeholder="e.g., John Doe"
                                placeholderTextColor={colors.textMuted}
                                value={ownerName}
                                onChangeText={setOwnerName}
                            />
                        </View>

                        {/* Email */}
                        <View style={styles.inputGroup}>
                            <Text style={[styles.label, { color: colors.text }]}>
                                Contact Email
                            </Text>
                            <TextInput
                                style={[
                                    styles.input,
                                    {
                                        backgroundColor: isDarkMode ? '#121212' : '#F5F5F5',
                                        borderColor: isDarkMode ? '#1A1A1A' : '#E5E5E5',
                                        color: colors.text,
                                    },
                                ]}
                                placeholder="e.g., owner@restaurant.com"
                                placeholderTextColor={colors.textMuted}
                                value={email}
                                onChangeText={setEmail}
                                keyboardType="email-address"
                                autoCapitalize="none"
                            />
                        </View>
                    </View>
                </ScrollView>

                {/* Footer Button */}
                <View style={styles.footer}>
                    <TouchableOpacity
                        style={[
                            styles.nextButton,
                            { backgroundColor: colors.primary },
                            !isFormValid && styles.buttonDisabled,
                        ]}
                        onPress={handleNext}
                        disabled={!isFormValid}
                        activeOpacity={0.8}>
                        <Text style={styles.nextButtonText}>Next Step</Text>
                        <Text style={styles.nextButtonArrow}>→</Text>
                    </TouchableOpacity>
                </View>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    flex: {
        flex: 1,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 8,
    },
    backButton: {
        width: 48,
        height: 48,
        justifyContent: 'center',
        alignItems: 'center',
    },
    backIcon: {
        fontSize: 32,
        fontWeight: '300',
    },
    headerTitle: {
        flex: 1,
        fontSize: 18,
        fontWeight: '700',
        textAlign: 'center',
    },
    headerSpacer: {
        width: 48,
    },
    stepIndicator: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 8,
        paddingVertical: 24,
    },
    stepActive: {
        width: 24,
        height: 6,
        borderRadius: 3,
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.4,
        shadowRadius: 10,
    },
    stepInactive: {
        width: 6,
        height: 6,
        borderRadius: 3,
    },
    scrollContent: {
        paddingHorizontal: 24,
        paddingBottom: 24,
    },
    titleSection: {
        marginBottom: 24,
    },
    title: {
        fontSize: 28,
        fontWeight: '700',
        letterSpacing: -0.5,
    },
    subtitle: {
        fontSize: 16,
        marginTop: 8,
        lineHeight: 24,
    },
    formSection: {
        gap: 24,
    },
    inputGroup: {
        gap: 8,
    },
    label: {
        fontSize: 14,
        fontWeight: '500',
        paddingLeft: 4,
    },
    input: {
        height: 56,
        borderRadius: 16,
        borderWidth: 1,
        paddingHorizontal: 20,
        fontSize: 16,
    },
    select: {
        height: 56,
        borderRadius: 16,
        borderWidth: 1,
        paddingHorizontal: 20,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    selectText: {
        fontSize: 16,
    },
    picker: {
        marginTop: 8,
        borderRadius: 16,
        borderWidth: 1,
        overflow: 'hidden',
    },
    pickerItem: {
        paddingVertical: 14,
        paddingHorizontal: 20,
    },
    pickerItemText: {
        fontSize: 16,
    },
    chipContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
        marginTop: 4,
    },
    chip: {
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: 20,
        borderWidth: 1,
    },
    chipText: {
        fontSize: 14,
        fontWeight: '500',
    },
    footer: {
        padding: 24,
        paddingBottom: 16,
    },
    nextButton: {
        height: 60,
        borderRadius: 30,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        shadowColor: '#00e5ff',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.3,
        shadowRadius: 20,
        elevation: 8,
    },
    buttonDisabled: {
        opacity: 0.5,
    },
    nextButtonText: {
        fontSize: 18,
        fontWeight: '700',
        color: '#000',
    },
    nextButtonArrow: {
        fontSize: 20,
        fontWeight: '700',
        color: '#000',
    },
});

export default OutletDetailsScreen;
