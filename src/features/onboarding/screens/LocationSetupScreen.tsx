import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    ScrollView,
    Alert,
    Platform,
    ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useTheme } from '../../../hooks/useTheme';

type OnboardingStackParamList = {
    OutletDetails: undefined;
    LocationSetup: { outletData: any };
    BankTax: { outletData: any };
    CreateCategory: undefined;
    AddMenuItem: undefined;
    Success: undefined;
};

type LocationSetupNavigationProp = NativeStackNavigationProp<
    OnboardingStackParamList,
    'LocationSetup'
>;

type LocationSetupRouteProp = RouteProp<OnboardingStackParamList, 'LocationSetup'>;

const CURRENT_STEP = 4;
const TOTAL_STEPS = 8;

export const LocationSetupScreen: React.FC = () => {
    const navigation = useNavigation<LocationSetupNavigationProp>();
    const route = useRoute<LocationSetupRouteProp>();
    const { colors, isDarkMode } = useTheme();

    const { outletData } = route.params;

    const [searchQuery, setSearchQuery] = useState('');
    const [address, setAddress] = useState('');
    const [floor, setFloor] = useState('');
    const [landmark, setLandmark] = useState('');
    const [isLoadingLocation, setIsLoadingLocation] = useState(false);
    const [coordinates, setCoordinates] = useState<{ lat: number; lng: number } | null>(null);

    const progressPercent = Math.round((CURRENT_STEP / TOTAL_STEPS) * 100);

    const handleGetLocation = async () => {
        setIsLoadingLocation(true);
        try {
            // TODO: Implement actual geolocation
            // const position = await Geolocation.getCurrentPosition();

            // Simulate getting location
            await new Promise(resolve => setTimeout(resolve, 1500));

            setCoordinates({ lat: 12.9716, lng: 77.5946 }); // Bangalore coords
            setAddress('123 MG Road, Bengaluru, Karnataka 560001');
        } catch (error) {
            Alert.alert('Location Error', 'Unable to get your current location. Please enter manually.');
        } finally {
            setIsLoadingLocation(false);
        }
    };

    useEffect(() => {
        // Auto-fetch location on mount
        handleGetLocation();
    }, []);

    const handleConfirm = () => {
        if (!address) {
            Alert.alert('Required', 'Please set your outlet location');
            return;
        }

        navigation.navigate('BankTax', {
            outletData: {
                ...outletData,
                location: {
                    address,
                    floor,
                    landmark,
                    coordinates,
                },
            },
        });
    };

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
                <View style={[styles.stepBadge, { backgroundColor: colors.primary + '15' }]}>
                    <Text style={[styles.stepBadgeText, { color: colors.primary }]}>
                        {CURRENT_STEP} / {TOTAL_STEPS}
                    </Text>
                </View>
            </View>

            {/* Progress Bar */}
            <View style={styles.progressSection}>
                <View style={styles.progressLabels}>
                    <Text style={[styles.progressLabel, { color: colors.primary }]}>
                        LOCATION & GEOLOCATION
                    </Text>
                    <Text style={[styles.progressPercent, { color: colors.textMuted }]}>
                        {progressPercent}% Complete
                    </Text>
                </View>
                <View style={[styles.progressTrack, { backgroundColor: isDarkMode ? 'rgba(255,255,255,0.1)' : '#E5E5E5' }]}>
                    <View
                        style={[styles.progressFill, { backgroundColor: colors.primary, width: `${progressPercent}%` }]}
                    />
                </View>
            </View>

            {/* Map Placeholder */}
            <View style={styles.mapSection}>
                <View style={[styles.mapPlaceholder, { backgroundColor: isDarkMode ? '#1A1A1A' : '#E5E5E5' }]}>
                    {/* Search Bar */}
                    <View style={styles.mapSearchContainer}>
                        <View style={[styles.mapSearchBar, {
                            backgroundColor: isDarkMode ? 'rgba(0,0,0,0.6)' : 'rgba(255,255,255,0.9)',
                            borderColor: isDarkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)',
                        }]}>
                            <Text style={{ color: colors.primary, fontSize: 20 }}>🔍</Text>
                            <TextInput
                                style={[styles.mapSearchInput, { color: colors.text }]}
                                placeholder="Search for address or area"
                                placeholderTextColor={colors.textMuted}
                                value={searchQuery}
                                onChangeText={setSearchQuery}
                            />
                        </View>
                    </View>

                    {/* Map Pin */}
                    <View style={styles.mapPinContainer}>
                        <Text style={[styles.mapPin, { color: colors.primary }]}>📍</Text>
                        <View style={styles.mapPinShadow} />
                    </View>

                    {/* GPS Button */}
                    <TouchableOpacity
                        style={[styles.gpsButton, {
                            backgroundColor: isDarkMode ? 'rgba(0,0,0,0.8)' : 'rgba(255,255,255,0.9)',
                            borderColor: colors.primary + '30',
                        }]}
                        onPress={handleGetLocation}
                        disabled={isLoadingLocation}>
                        {isLoadingLocation ? (
                            <ActivityIndicator size="small" color={colors.primary} />
                        ) : (
                            <Text style={{ color: colors.primary, fontSize: 20 }}>◎</Text>
                        )}
                    </TouchableOpacity>

                    {/* Hint */}
                    <View style={[styles.mapHint, {
                        backgroundColor: isDarkMode ? 'rgba(0,0,0,0.6)' : 'rgba(255,255,255,0.9)',
                    }]}>
                        <Text style={[styles.mapHintText, { color: colors.textSecondary }]}>
                            Drag pin to exact entrance
                        </Text>
                    </View>
                </View>
            </View>

            {/* Form Section */}
            <ScrollView
                style={styles.formContainer}
                contentContainerStyle={styles.formContent}
                showsVerticalScrollIndicator={false}>

                <Text style={[styles.formTitle, { color: colors.text }]}>
                    Confirm Outlet Location
                </Text>

                {/* Detected Address */}
                <View style={styles.addressCard}>
                    <View style={[styles.addressIcon, { backgroundColor: colors.primary + '15' }]}>
                        <Text style={{ color: colors.primary }}>🗺️</Text>
                    </View>
                    <View style={styles.addressContent}>
                        <Text style={[styles.addressLabel, { color: colors.textMuted }]}>
                            DETECTED ADDRESS
                        </Text>
                        <Text style={[styles.addressText, { color: colors.textSecondary }]}>
                            {address || 'Fetching your location...'}
                        </Text>
                    </View>
                </View>

                {/* Floor/Shop Number */}
                <View style={styles.inputGroup}>
                    <Text style={[styles.inputLabel, { color: colors.textMuted }]}>
                        FLOOR / SHOP NUMBER
                    </Text>
                    <TextInput
                        style={[styles.input, {
                            backgroundColor: isDarkMode ? 'rgba(255,255,255,0.05)' : '#F5F5F5',
                            borderColor: isDarkMode ? 'rgba(255,255,255,0.1)' : '#E5E5E5',
                            color: colors.text,
                        }]}
                        placeholder="e.g. Unit 402, Level 4"
                        placeholderTextColor={colors.textMuted}
                        value={floor}
                        onChangeText={setFloor}
                    />
                </View>

                {/* Landmark */}
                <View style={styles.inputGroup}>
                    <Text style={[styles.inputLabel, { color: colors.textMuted }]}>
                        LANDMARK
                    </Text>
                    <TextInput
                        style={[styles.input, {
                            backgroundColor: isDarkMode ? 'rgba(255,255,255,0.05)' : '#F5F5F5',
                            borderColor: isDarkMode ? 'rgba(255,255,255,0.1)' : '#E5E5E5',
                            color: colors.text,
                        }]}
                        placeholder="e.g. Opposite the central park fountain"
                        placeholderTextColor={colors.textMuted}
                        value={landmark}
                        onChangeText={setLandmark}
                    />
                </View>

                {/* Info Box */}
                <View style={[styles.infoBox, {
                    backgroundColor: colors.primary + '08',
                    borderColor: colors.primary + '20',
                }]}>
                    <Text style={{ color: colors.primary }}>ℹ️</Text>
                    <Text style={[styles.infoText, { color: colors.textMuted }]}>
                        Providing an accurate landmark helps our delivery partners find your outlet faster during peak hours.
                    </Text>
                </View>
            </ScrollView>

            {/* Bottom Button */}
            <View style={styles.footer}>
                <TouchableOpacity
                    style={[
                        styles.confirmButton,
                        { backgroundColor: colors.primary },
                        !address && styles.buttonDisabled,
                    ]}
                    onPress={handleConfirm}
                    disabled={!address}
                    activeOpacity={0.8}>
                    <Text style={styles.confirmButtonText}>Confirm Location</Text>
                    <Text style={styles.confirmButtonArrow}>→</Text>
                </TouchableOpacity>
            </View>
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
        paddingHorizontal: 16,
        paddingVertical: 8,
    },
    backButton: {
        width: 40,
        height: 40,
        justifyContent: 'center',
        alignItems: 'flex-start',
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
    stepBadge: {
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 12,
    },
    stepBadgeText: {
        fontSize: 12,
        fontWeight: '700',
    },
    progressSection: {
        paddingHorizontal: 16,
        paddingBottom: 16,
    },
    progressLabels: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 8,
    },
    progressLabel: {
        fontSize: 11,
        fontWeight: '600',
        letterSpacing: 1,
    },
    progressPercent: {
        fontSize: 11,
    },
    progressTrack: {
        height: 6,
        borderRadius: 3,
        overflow: 'hidden',
    },
    progressFill: {
        height: '100%',
        borderRadius: 3,
    },
    mapSection: {
        aspectRatio: 4 / 3,
    },
    mapPlaceholder: {
        flex: 1,
        position: 'relative',
    },
    mapSearchContainer: {
        position: 'absolute',
        top: 16,
        left: 16,
        right: 16,
        zIndex: 10,
    },
    mapSearchBar: {
        flexDirection: 'row',
        alignItems: 'center',
        height: 48,
        borderRadius: 24,
        paddingHorizontal: 16,
        borderWidth: 1,
        gap: 12,
    },
    mapSearchInput: {
        flex: 1,
        fontSize: 14,
    },
    mapPinContainer: {
        position: 'absolute',
        top: '50%',
        left: '50%',
        marginLeft: -24,
        marginTop: -48,
        alignItems: 'center',
    },
    mapPin: {
        fontSize: 48,
    },
    mapPinShadow: {
        width: 8,
        height: 4,
        backgroundColor: 'rgba(0,0,0,0.3)',
        borderRadius: 4,
        marginTop: -4,
    },
    gpsButton: {
        position: 'absolute',
        bottom: 16,
        right: 16,
        width: 48,
        height: 48,
        borderRadius: 24,
        borderWidth: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    mapHint: {
        position: 'absolute',
        bottom: 16,
        left: 16,
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 12,
    },
    mapHintText: {
        fontSize: 10,
    },
    formContainer: {
        flex: 1,
        marginTop: -16,
        borderTopLeftRadius: 16,
        borderTopRightRadius: 16,
    },
    formContent: {
        padding: 24,
        paddingBottom: 120,
    },
    formTitle: {
        fontSize: 20,
        fontWeight: '700',
        marginBottom: 24,
    },
    addressCard: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        gap: 16,
        marginBottom: 24,
    },
    addressIcon: {
        width: 32,
        height: 32,
        borderRadius: 16,
        alignItems: 'center',
        justifyContent: 'center',
    },
    addressContent: {
        flex: 1,
    },
    addressLabel: {
        fontSize: 11,
        fontWeight: '500',
        letterSpacing: 1,
        marginBottom: 4,
    },
    addressText: {
        fontSize: 14,
        lineHeight: 22,
    },
    inputGroup: {
        marginBottom: 20,
    },
    inputLabel: {
        fontSize: 11,
        fontWeight: '600',
        letterSpacing: 1,
        marginBottom: 8,
        marginLeft: 4,
    },
    input: {
        height: 56,
        borderRadius: 16,
        borderWidth: 1,
        paddingHorizontal: 16,
        fontSize: 16,
    },
    infoBox: {
        flexDirection: 'row',
        padding: 16,
        borderRadius: 16,
        borderWidth: 1,
        gap: 12,
        marginTop: 8,
    },
    infoText: {
        flex: 1,
        fontSize: 12,
        lineHeight: 18,
    },
    footer: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        padding: 24,
        paddingTop: 40,
    },
    confirmButton: {
        height: 64,
        borderRadius: 32,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        shadowColor: '#00e5ff',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.3,
        shadowRadius: 30,
        elevation: 8,
    },
    buttonDisabled: {
        opacity: 0.5,
    },
    confirmButtonText: {
        fontSize: 18,
        fontWeight: '700',
        color: '#000',
    },
    confirmButtonArrow: {
        fontSize: 20,
        fontWeight: '700',
        color: '#000',
    },
});

export default LocationSetupScreen;
