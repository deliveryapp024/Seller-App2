import React, { useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    Image,
    Animated,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { OnboardingStackParamList } from '../../../navigation/OnboardingNavigator';
import { useTheme } from '../../../hooks/useTheme';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CheckCircle, ArrowRight } from 'lucide-react-native';
import { CommonActions } from '@react-navigation/native';

type Props = NativeStackScreenProps<OnboardingStackParamList, 'Success'>;

export const SuccessScreen: React.FC<Props> = ({ navigation, route }) => {
    const { colors, isDarkMode } = useTheme();

    // Animation for the checkmark
    const scaleValue = new Animated.Value(0);

    useEffect(() => {
        Animated.spring(scaleValue, {
            toValue: 1,
            friction: 5,
            useNativeDriver: true,
        }).start();
    }, []);

    const handleGoToDashboard = () => {
        // Navigate to Main app, resetting the navigation stack
        navigation.dispatch(
            CommonActions.reset({
                index: 0,
                routes: [{ name: 'Main' as any }],
            })
        );
    };

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
            <View style={styles.content}>
                <Animated.View style={[styles.iconContainer, { transform: [{ scale: scaleValue }] }]}>
                    <View style={[styles.circle, { backgroundColor: 'rgba(74, 222, 128, 0.1)' }]}>
                        <CheckCircle size={80} color={colors.success} fill={isDarkMode ? 'rgba(74, 222, 128, 0.2)' : 'transparent'} />
                    </View>
                </Animated.View>

                <Text style={[styles.title, { color: colors.text }]}>Registration Successful!</Text>
                <Text style={[styles.subtitle, { color: colors.textMuted }]}>
                    Your outlet details have been submitted for verification. You can now access your dashboard and manage your business.
                </Text>

                <View style={[styles.infoCard, {
                    backgroundColor: isDarkMode ? 'rgba(255,255,255,0.05)' : '#F5F5F5',
                    borderColor: isDarkMode ? 'rgba(255,255,255,0.1)' : '#E5E5E5'
                }]}>
                    <Text style={[styles.infoTitle, { color: colors.text }]}>What's Next?</Text>
                    <View style={styles.infoItem}>
                        <View style={[styles.bullet, { backgroundColor: colors.primary }]} />
                        <Text style={[styles.infoText, { color: colors.textMuted }]}>
                            Our team will verify your documents within 24 hours.
                        </Text>
                    </View>
                    <View style={styles.infoItem}>
                        <View style={[styles.bullet, { backgroundColor: colors.primary }]} />
                        <Text style={[styles.infoText, { color: colors.textMuted }]}>
                            You can start adding more menu items and setting up your store profile.
                        </Text>
                    </View>
                </View>
            </View>

            <View style={[styles.footer, {
                backgroundColor: isDarkMode ? '#0D1F1F' : '#FFFFFF',
                borderColor: isDarkMode ? 'rgba(255,255,255,0.1)' : '#E5E5E5'
            }]}>
                <TouchableOpacity
                    style={[styles.nextButton, { backgroundColor: colors.primary }]}
                    onPress={handleGoToDashboard}>
                    <Text style={styles.nextButtonText}>Go to Dashboard</Text>
                    <ArrowRight size={20} color="#000" style={{ marginLeft: 8 }} />
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    content: {
        flex: 1,
        padding: 30,
        justifyContent: 'center',
        alignItems: 'center',
    },
    iconContainer: {
        marginBottom: 30,
    },
    circle: {
        width: 120,
        height: 120,
        borderRadius: 60,
        justifyContent: 'center',
        alignItems: 'center',
    },
    title: {
        fontSize: 28,
        fontFamily: 'Outfit-Bold',
        textAlign: 'center',
        marginBottom: 16,
    },
    subtitle: {
        fontSize: 16,
        fontFamily: 'Inter-Regular',
        textAlign: 'center',
        marginBottom: 40,
        lineHeight: 24,
    },
    infoCard: {
        width: '100%',
        padding: 20,
        borderRadius: 16,
        borderWidth: 1,
    },
    infoTitle: {
        fontSize: 18,
        fontFamily: 'Outfit-SemiBold',
        marginBottom: 16,
    },
    infoItem: {
        flexDirection: 'row',
        marginBottom: 12,
    },
    bullet: {
        width: 8,
        height: 8,
        borderRadius: 4,
        marginTop: 6,
        marginRight: 12,
    },
    infoText: {
        flex: 1,
        fontSize: 14,
        fontFamily: 'Inter-Regular',
        lineHeight: 20,
    },
    footer: {
        padding: 20,
        borderTopWidth: 1,
    },
    nextButton: {
        height: 50,
        borderRadius: 25,
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'row',
    },
    nextButtonText: {
        color: '#000000',
        fontSize: 16,
        fontFamily: 'Outfit-Bold',
    },
});
