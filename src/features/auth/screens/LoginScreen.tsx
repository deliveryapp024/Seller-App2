import React, { useState, useCallback } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    KeyboardAvoidingView,
    Platform,
    Alert,
    ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useTheme } from '../../../hooks/useTheme';

type RootStackParamList = {
    Login: undefined;
    OTP: { phone: string };
    Onboarding: undefined;
};

type LoginScreenNavigationProp = NativeStackNavigationProp<
    RootStackParamList,
    'Login'
>;

export const LoginScreen: React.FC = () => {
    const navigation = useNavigation<LoginScreenNavigationProp>();
    const { colors, isDarkMode } = useTheme();
    const [phone, setPhone] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handlePhoneChange = (text: string) => {
        // Only allow digits and limit to 10
        const cleaned = text.replace(/\D/g, '').slice(0, 10);
        setPhone(cleaned);
    };

    const formatPhone = (value: string) => {
        // Format as 00000 00000
        if (value.length <= 5) return value;
        return `${value.slice(0, 5)} ${value.slice(5)}`;
    };

    const handleGetOTP = useCallback(async () => {
        if (phone.length !== 10) {
            Alert.alert('Invalid Number', 'Please enter a valid 10-digit mobile number');
            return;
        }

        setIsLoading(true);
        try {
            // TODO: Call API to send OTP
            // await authService.sendOTP(phone);

            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1000));

            navigation.navigate('OTP', { phone });
        } catch (error) {
            Alert.alert('Error', 'Failed to send OTP. Please try again.');
        } finally {
            setIsLoading(false);
        }
    }, [phone, navigation]);

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
            {/* Cyan Glow Effect */}
            <View style={styles.glowEffect} />

            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : undefined}
                style={styles.content}>

                {/* Back Button */}
                <TouchableOpacity style={styles.backButton}>
                    {/* Placeholder for back - will be used when integrated with navigation */}
                </TouchableOpacity>

                {/* Headline Section */}
                <View style={styles.headerSection}>
                    <Text style={[styles.headline, { color: colors.text }]}>
                        Grow your{'\n'}business with us
                    </Text>
                    <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
                        Enter your mobile number to get started.
                    </Text>
                </View>

                {/* Mobile Input Section */}
                <View style={styles.inputSection}>
                    <Text style={[styles.inputLabel, { color: colors.textMuted }]}>
                        MOBILE NUMBER
                    </Text>

                    <View style={[styles.inputContainer, { borderBottomColor: colors.primary }]}>
                        {/* Country Code */}
                        <View style={[styles.countryCode, {
                            backgroundColor: isDarkMode ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)',
                            borderColor: isDarkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)',
                        }]}>
                            <Text style={styles.flagEmoji}>🇮🇳</Text>
                            <Text style={[styles.countryCodeText, { color: colors.text }]}>+91</Text>
                        </View>

                        {/* Phone Input */}
                        <TextInput
                            style={[styles.phoneInput, { color: colors.text }]}
                            placeholder="00000 00000"
                            placeholderTextColor={colors.textMuted}
                            keyboardType="phone-pad"
                            value={formatPhone(phone)}
                            onChangeText={handlePhoneChange}
                            maxLength={11} // 10 digits + 1 space
                            autoFocus
                        />
                    </View>
                </View>

                {/* Spacer */}
                <View style={styles.spacer} />

                {/* Bottom Section */}
                <View style={styles.bottomSection}>
                    {/* Terms Text */}
                    <Text style={[styles.termsText, { color: colors.textMuted }]}>
                        By continuing, you agree to our{' '}
                        <Text style={[styles.termsLink, { color: colors.primary }]}>Terms of Service</Text>
                        {' & '}
                        <Text style={[styles.termsLink, { color: colors.primary }]}>Privacy Policy</Text>
                    </Text>

                    {/* Get OTP Button */}
                    <TouchableOpacity
                        style={[
                            styles.otpButton,
                            { backgroundColor: colors.primary },
                            phone.length !== 10 && styles.otpButtonDisabled,
                        ]}
                        onPress={handleGetOTP}
                        disabled={phone.length !== 10 || isLoading}
                        activeOpacity={0.8}>
                        {isLoading ? (
                            <ActivityIndicator color="#000" />
                        ) : (
                            <>
                                <Text style={styles.otpButtonText}>GET OTP</Text>
                                <Text style={styles.otpButtonArrow}>→</Text>
                            </>
                        )}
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
    glowEffect: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: 320,
        backgroundColor: 'transparent',
        // Simulating radial gradient with box shadow
        shadowColor: '#00e5ff',
        shadowOffset: { width: 0, height: -80 },
        shadowOpacity: 0.15,
        shadowRadius: 150,
    },
    content: {
        flex: 1,
        paddingHorizontal: 24,
        paddingTop: 16,
        paddingBottom: 32,
    },
    backButton: {
        width: 48,
        height: 48,
        marginLeft: -16,
        justifyContent: 'center',
        alignItems: 'center',
    },
    headerSection: {
        marginTop: 40,
    },
    headline: {
        fontSize: 40,
        fontWeight: '800',
        lineHeight: 44,
        letterSpacing: -1,
    },
    subtitle: {
        fontSize: 18,
        fontWeight: '500',
        marginTop: 16,
    },
    inputSection: {
        marginTop: 48,
    },
    inputLabel: {
        fontSize: 12,
        fontWeight: '700',
        letterSpacing: 2,
        marginBottom: 12,
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        borderBottomWidth: 2,
        paddingBottom: 12,
        gap: 12,
    },
    countryCode: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 8,
        borderWidth: 1,
    },
    flagEmoji: {
        fontSize: 20,
    },
    countryCodeText: {
        fontSize: 18,
        fontWeight: '700',
    },
    phoneInput: {
        flex: 1,
        fontSize: 24,
        fontWeight: '700',
        letterSpacing: 4,
        padding: 0,
    },
    spacer: {
        flex: 1,
    },
    bottomSection: {
        gap: 24,
    },
    termsText: {
        fontSize: 13,
        lineHeight: 20,
        textAlign: 'center',
        maxWidth: 280,
        alignSelf: 'center',
    },
    termsLink: {
        fontWeight: '500',
    },
    otpButton: {
        flexDirection: 'row',
        height: 64,
        borderRadius: 32,
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        shadowColor: '#00e5ff',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.3,
        shadowRadius: 25,
        elevation: 8,
    },
    otpButtonDisabled: {
        opacity: 0.5,
    },
    otpButtonText: {
        fontSize: 18,
        fontWeight: '700',
        color: '#000',
        letterSpacing: 2,
    },
    otpButtonArrow: {
        fontSize: 20,
        fontWeight: '700',
        color: '#000',
        marginLeft: 4,
    },
});

export default LoginScreen;
