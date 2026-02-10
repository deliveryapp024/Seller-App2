import React, { useState, useRef, useEffect, useCallback } from 'react';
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
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useTheme } from '../../../hooks/useTheme';

type RootStackParamList = {
    Login: undefined;
    OTP: { phone: string };
    Onboarding: undefined;
    MainTabs: undefined;
};

type OTPScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'OTP'>;
type OTPScreenRouteProp = RouteProp<RootStackParamList, 'OTP'>;

const OTP_LENGTH = 4;
const RESEND_TIMER = 45;

export const OTPScreen: React.FC = () => {
    const navigation = useNavigation<OTPScreenNavigationProp>();
    const route = useRoute<OTPScreenRouteProp>();
    const { colors, isDarkMode } = useTheme();

    const { phone } = route.params;

    const [otp, setOtp] = useState<string[]>(Array(OTP_LENGTH).fill(''));
    const [timer, setTimer] = useState(RESEND_TIMER);
    const [isLoading, setIsLoading] = useState(false);
    const [canResend, setCanResend] = useState(false);

    const inputRefs = useRef<(TextInput | null)[]>([]);

    // Countdown timer
    useEffect(() => {
        if (timer > 0) {
            const interval = setInterval(() => {
                setTimer(prev => prev - 1);
            }, 1000);
            return () => clearInterval(interval);
        } else {
            setCanResend(true);
        }
    }, [timer]);

    const formatTimer = (seconds: number) => {
        const mins = Math.floor(seconds / 60).toString().padStart(2, '0');
        const secs = (seconds % 60).toString().padStart(2, '0');
        return `${mins}:${secs}`;
    };

    const formatPhone = (number: string) => {
        return `+91 ${number.slice(0, 5)} ${number.slice(5)}`;
    };

    const handleOtpChange = (value: string, index: number) => {
        // Only allow single digit
        const digit = value.replace(/\D/g, '').slice(-1);

        const newOtp = [...otp];
        newOtp[index] = digit;
        setOtp(newOtp);

        // Auto-focus next input
        if (digit && index < OTP_LENGTH - 1) {
            inputRefs.current[index + 1]?.focus();
        }
    };

    const handleKeyPress = (key: string, index: number) => {
        if (key === 'Backspace' && !otp[index] && index > 0) {
            inputRefs.current[index - 1]?.focus();
        }
    };

    const handleResendOTP = useCallback(async () => {
        if (!canResend) return;

        setCanResend(false);
        setTimer(RESEND_TIMER);

        try {
            // TODO: Call API to resend OTP
            // await authService.sendOTP(phone);
            Alert.alert('OTP Sent', 'A new OTP has been sent to your mobile number');
        } catch (error) {
            Alert.alert('Error', 'Failed to resend OTP. Please try again.');
            setCanResend(true);
        }
    }, [canResend, phone]);

    const handleVerify = useCallback(async () => {
        const otpCode = otp.join('');

        if (otpCode.length !== OTP_LENGTH) {
            Alert.alert('Invalid OTP', 'Please enter the complete 4-digit OTP');
            return;
        }

        setIsLoading(true);
        try {
            // TODO: Call API to verify OTP
            // const response = await authService.verifyOTP(phone, otpCode);

            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1500));

            // Navigate based on user status (new user vs existing)
            // For now, assume new user and go to onboarding
            navigation.reset({
                index: 0,
                routes: [{ name: 'Onboarding' }],
            });
        } catch (error) {
            Alert.alert('Error', 'Invalid OTP. Please try again.');
        } finally {
            setIsLoading(false);
        }
    }, [otp, navigation]);

    const isOtpComplete = otp.every(digit => digit !== '');

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : undefined}
                style={styles.content}>

                {/* Back Button */}
                <TouchableOpacity
                    style={styles.backButton}
                    onPress={() => navigation.goBack()}>
                    <Text style={[styles.backIcon, { color: colors.text }]}>‹</Text>
                </TouchableOpacity>

                {/* Header Section */}
                <View style={styles.headerSection}>
                    <Text style={[styles.headline, { color: colors.text }]}>
                        Verify Mobile Number
                    </Text>
                    <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
                        Enter the 4-digit code sent to{' '}
                        <Text style={[styles.phoneHighlight, { color: colors.text }]}>
                            {formatPhone(phone)}
                        </Text>
                    </Text>
                </View>

                {/* OTP Input Boxes */}
                <View style={styles.otpContainer}>
                    {otp.map((digit, index) => (
                        <TextInput
                            key={index}
                            ref={ref => (inputRefs.current[index] = ref)}
                            style={[
                                styles.otpInput,
                                {
                                    backgroundColor: isDarkMode ? '#121212' : '#f0f0f0',
                                    color: colors.text,
                                    borderColor: digit ? colors.primary : 'transparent',
                                },
                            ]}
                            value={digit}
                            onChangeText={value => handleOtpChange(value, index)}
                            onKeyPress={({ nativeEvent }) => handleKeyPress(nativeEvent.key, index)}
                            keyboardType="number-pad"
                            maxLength={1}
                            autoFocus={index === 0}
                            selectTextOnFocus
                        />
                    ))}
                </View>

                {/* Timer & Resend */}
                <View style={styles.timerSection}>
                    <View style={[styles.timerBox, {
                        backgroundColor: isDarkMode ? '#121212' : '#f0f0f0',
                        borderColor: isDarkMode ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)',
                    }]}>
                        <Text style={[styles.timerText, { color: colors.text }]}>
                            {formatTimer(timer)}
                        </Text>
                    </View>

                    <Text style={[styles.resendText, { color: colors.textSecondary }]}>
                        Didn't receive a code?{' '}
                        <Text
                            style={[
                                styles.resendLink,
                                { color: canResend ? colors.primary : colors.textMuted },
                            ]}
                            onPress={handleResendOTP}>
                            Resend OTP
                        </Text>
                    </Text>
                </View>

                {/* Spacer */}
                <View style={styles.spacer} />

                {/* Verify Button */}
                <View style={styles.bottomSection}>
                    <TouchableOpacity
                        style={[
                            styles.verifyButton,
                            { backgroundColor: colors.primary },
                            !isOtpComplete && styles.verifyButtonDisabled,
                        ]}
                        onPress={handleVerify}
                        disabled={!isOtpComplete || isLoading}
                        activeOpacity={0.8}>
                        {isLoading ? (
                            <ActivityIndicator color="#000" />
                        ) : (
                            <Text style={styles.verifyButtonText}>Verify & Continue</Text>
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
    content: {
        flex: 1,
        paddingHorizontal: 24,
        paddingTop: 12,
        paddingBottom: 40,
    },
    backButton: {
        width: 48,
        height: 48,
        marginLeft: -12,
        justifyContent: 'center',
        alignItems: 'center',
    },
    backIcon: {
        fontSize: 36,
        fontWeight: '300',
    },
    headerSection: {
        marginTop: 16,
        marginBottom: 40,
    },
    headline: {
        fontSize: 28,
        fontWeight: '700',
        letterSpacing: -0.5,
        marginBottom: 12,
    },
    subtitle: {
        fontSize: 16,
        lineHeight: 24,
    },
    phoneHighlight: {
        fontWeight: '500',
    },
    otpContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        gap: 16,
        marginBottom: 40,
    },
    otpInput: {
        width: 64,
        height: 64,
        borderRadius: 16,
        borderWidth: 2,
        fontSize: 24,
        fontWeight: '700',
        textAlign: 'center',
    },
    timerSection: {
        alignItems: 'center',
        gap: 24,
    },
    timerBox: {
        paddingHorizontal: 24,
        paddingVertical: 12,
        borderRadius: 12,
        borderWidth: 1,
    },
    timerText: {
        fontSize: 18,
        fontWeight: '700',
        letterSpacing: 1,
    },
    resendText: {
        fontSize: 14,
    },
    resendLink: {
        fontWeight: '600',
    },
    spacer: {
        flex: 1,
    },
    bottomSection: {
        paddingTop: 48,
    },
    verifyButton: {
        height: 60,
        borderRadius: 30,
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#00e5ff',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.3,
        shadowRadius: 20,
        elevation: 8,
    },
    verifyButtonDisabled: {
        opacity: 0.5,
    },
    verifyButtonText: {
        fontSize: 18,
        fontWeight: '700',
        color: '#000',
    },
});

export default OTPScreen;
