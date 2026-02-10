import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '../../../hooks/useTheme';
import {
    Check,
    Lightbulb,
    Info,
    ArrowRight,
} from 'lucide-react-native';

// Design tokens
const COLORS = {
    primary: '#00e5ff',
    backgroundDark: '#000000',
    surfaceDark: '#121212',
    textPrimary: '#ffffff',
    textSecondary: '#9ca3af',
    error: '#ef4444',
    white5: 'rgba(255,255,255,0.05)',
    white10: 'rgba(255,255,255,0.1)',
    white20: 'rgba(255,255,255,0.2)',
};

export const ResolutionScreen: React.FC = () => {
    const navigation = useNavigation();
    const { colors, isDarkMode } = useTheme();

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView
                style={styles.content}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.contentContainer}
            >
                {/* Success Hero Section */}
                <View style={styles.heroSection}>
                    {/* Animated Checkmark */}
                    <View style={styles.checkmarkContainer}>
                        <View style={styles.checkmarkGlow} />
                        <View style={styles.checkmarkCircle}>
                            <Check size={40} color={COLORS.primary} strokeWidth={3} />
                        </View>
                    </View>

                    {/* Text Content */}
                    <View style={styles.textContent}>
                        <Text style={styles.title}>Refund Processed</Text>
                        <Text style={styles.subtitle}>
                            Order #4928 has been updated in your payout ledger.
                        </Text>

                        {/* Financial Impact Pill */}
                        <View style={styles.impactPill}>
                            <View style={styles.impactDot} />
                            <Text style={styles.impactText}>-$12.50 refunded</Text>
                        </View>
                    </View>
                </View>

                {/* Training Tip Card */}
                <View style={styles.tipCard}>
                    {/* Decorative Gradient Line */}
                    <View style={styles.gradientLine} />

                    <View style={styles.tipContent}>
                        <View style={styles.tipHeader}>
                            <View style={styles.tipIconRow}>
                                <Lightbulb size={20} color={COLORS.primary} fill={COLORS.primary} />
                                <Text style={styles.tipLabel}>TRAINING TIP</Text>
                            </View>
                        </View>

                        <Text style={styles.tipTitle}>Prevent Future Spills</Text>
                        <Text style={styles.tipDescription}>
                            Double-seal soup containers and check lids tightly to avoid customer complaints about leakage.
                        </Text>

                        {/* Contextual Image */}
                        <View style={styles.tipImageContainer}>
                            <View style={styles.tipImageOverlay} />
                            <Image
                                source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCa4IYb5B0aiD3rqJtUv49EriKbXzxnG55-jaR_V1vmVcJaJEtbPIilV8hktGt4wq2GtayTlXu4yaZvCVQ4MCVTikz_NELdKpl7sFhBxkuXr_E5P0y0DcGH7muKt7-ZWyyLWb1i1kwxIH8YVNYivgt2idjHlunE2OBqDVRzf09PhD8rOlVEvVcPfFe3nIMO0HkEqSJZO6l8c6XKoiI0ZTQ5pqPPDECZXiiEGnJa9Yki6FecVWAuaFIOJH_gje92cr7-sjoWvxGi4yQ' }}
                                style={styles.tipImage}
                                resizeMode="cover"
                            />
                            <View style={styles.tipImageLabel}>
                                <Info size={14} color="#fff" />
                                <Text style={styles.tipImageLabelText}>Standard Packaging Guide</Text>
                            </View>
                        </View>
                    </View>
                </View>

                {/* Spacer */}
                <View style={styles.spacer} />

                {/* Done Button */}
                <TouchableOpacity
                    style={styles.doneButton}
                    onPress={() => navigation.goBack()}
                    activeOpacity={0.8}
                >
                    <View style={styles.doneButtonInner}>
                        <Text style={styles.doneButtonText}>Done</Text>
                        <ArrowRight size={20} color="#000" />
                    </View>
                </TouchableOpacity>

                {/* Bottom Safe Area */}
                <View style={styles.bottomSafeArea} />
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.backgroundDark,
    },
    content: {
        flex: 1,
    },
    contentContainer: {
        paddingHorizontal: 20,
        paddingTop: 24,
        paddingBottom: 20,
    },
    heroSection: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 32,
        minHeight: 300,
    },
    checkmarkContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 32,
    },
    checkmarkGlow: {
        position: 'absolute',
        width: 96,
        height: 96,
        borderRadius: 48,
        backgroundColor: COLORS.primary,
        opacity: 0.3,
    },
    checkmarkCircle: {
        width: 96,
        height: 96,
        borderRadius: 48,
        borderWidth: 4,
        borderColor: COLORS.primary,
        backgroundColor: COLORS.backgroundDark,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.5,
        shadowRadius: 20,
        elevation: 10,
    },
    textContent: {
        alignItems: 'center',
    },
    title: {
        fontSize: 32,
        fontWeight: '800',
        color: '#fff',
        marginBottom: 12,
        letterSpacing: -0.5,
    },
    subtitle: {
        fontSize: 16,
        fontWeight: '500',
        color: COLORS.textSecondary,
        textAlign: 'center',
        lineHeight: 24,
        maxWidth: 280,
        marginBottom: 16,
    },
    impactPill: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        paddingHorizontal: 16,
        paddingVertical: 6,
        borderRadius: 20,
        backgroundColor: COLORS.surfaceDark,
        borderWidth: 1,
        borderColor: COLORS.white10,
    },
    impactDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: COLORS.error,
    },
    impactText: {
        fontSize: 14,
        fontWeight: '600',
        color: COLORS.textSecondary,
    },
    tipCard: {
        backgroundColor: COLORS.surfaceDark,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: COLORS.white5,
        overflow: 'hidden',
        marginBottom: 16,
    },
    gradientLine: {
        height: 2,
        backgroundColor: COLORS.primary,
        opacity: 0.5,
    },
    tipContent: {
        padding: 20,
    },
    tipHeader: {
        marginBottom: 12,
    },
    tipIconRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    tipLabel: {
        fontSize: 12,
        fontWeight: '700',
        color: COLORS.primary,
        letterSpacing: 1,
    },
    tipTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: '#fff',
        marginBottom: 8,
        lineHeight: 24,
    },
    tipDescription: {
        fontSize: 14,
        color: COLORS.textSecondary,
        lineHeight: 20,
        marginBottom: 16,
    },
    tipImageContainer: {
        width: '100%',
        height: 128,
        borderRadius: 12,
        overflow: 'hidden',
        position: 'relative',
    },
    tipImageOverlay: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0,0,0,0.3)',
        zIndex: 10,
    },
    tipImage: {
        width: '100%',
        height: '100%',
    },
    tipImageLabel: {
        position: 'absolute',
        bottom: 12,
        left: 16,
        zIndex: 20,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },
    tipImageLabelText: {
        fontSize: 12,
        fontWeight: '500',
        color: '#fff',
    },
    spacer: {
        height: 8,
    },
    doneButton: {
        backgroundColor: COLORS.primary,
        borderRadius: 28,
        height: 56,
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.3,
        shadowRadius: 15,
        elevation: 8,
        overflow: 'hidden',
    },
    doneButtonInner: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
    },
    doneButtonText: {
        fontSize: 18,
        fontWeight: '700',
        color: '#000',
    },
    bottomSafeArea: {
        height: 4,
    },
});

export default ResolutionScreen;
