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
    Star,
    Sparkles,
    Send,
    Smile,
} from 'lucide-react-native';

// Design tokens
const COLORS = {
    primary: '#0ddbf2',
    backgroundDark: '#000000',
    surfaceDark: '#121212',
    surfaceBorder: '#27272a',
    textPrimary: '#ffffff',
    textSecondary: '#9ca3af',
    textMuted: '#52525b',
    white5: 'rgba(255,255,255,0.05)',
    white10: 'rgba(255,255,255,0.1)',
};

// Mock data
const SMART_REPLIES = [
    { id: '1', text: 'Thank you for the feedback!', isSelected: true },
    { id: '2', text: 'Apology for delay', isSelected: false },
    { id: '3', text: 'We appreciate you', isSelected: false },
];

const MOCK_REVIEW = {
    customerName: 'Sarah Jenkins',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDmODG6o5ZJlBTTGhYvaKowH-iLhdmZj9sFuN-nli6_Nq5-HdY_utkgL62EjdO0FfKNa-Bvyq7KDGZT9NfhFUoGL8CizfjWyadD5pEte6dL_PpKDTXjqPSOJWOHUU7OGqUgFsAlrkEP7twmm7z0Ptq_8tusEate11L-W0jZDgdkqFRRZV7tBZh2RgPipe8tIoaZx8Fi0721M98yIjLv7L7fwdvKElZ2Xt-5WPluRfey6MEXQ2_AmTchOi4_OzFjfRNFGgm7W-YOHlQ',
    rating: 4,
    timeAgo: '2 days ago',
    reviewText: 'The food was amazing, but the delivery took a bit longer than expected.',
};

export const ReplyReviewScreen: React.FC = () => {
    const navigation = useNavigation();
    const { colors, isDarkMode } = useTheme();
    const [replyText, setReplyText] = useState('');
    const [selectedReply, setSelectedReply] = useState('1');

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity
                    style={styles.backButton}
                    onPress={() => navigation.goBack()}
                    activeOpacity={0.7}
                >
                    <ArrowLeft size={24} color="#fff" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Reply to Review</Text>
                <View style={styles.headerSpacer} />
            </View>

            <ScrollView
                style={styles.content}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.contentContainer}
            >
                {/* Original Review Context Card */}
                <View style={styles.reviewCard}>
                    <View style={styles.reviewHeader}>
                        <View style={styles.reviewUser}>
                            <Image source={{ uri: MOCK_REVIEW.avatar }} style={styles.avatar} />
                            <View>
                                <Text style={styles.customerName}>{MOCK_REVIEW.customerName}</Text>
                                <Text style={styles.timeAgo}>{MOCK_REVIEW.timeAgo}</Text>
                            </View>
                        </View>
                        <View style={styles.ratingBadge}>
                            <Text style={styles.ratingText}>4.0</Text>
                            <Star size={16} color={COLORS.primary} fill={COLORS.primary} />
                        </View>
                    </View>

                    {/* Stars Row */}
                    <View style={styles.starsRow}>
                        {[...Array(5)].map((_, index) => (
                            <Star
                                key={index}
                                size={20}
                                color={index < MOCK_REVIEW.rating ? COLORS.primary : COLORS.surfaceBorder}
                                fill={index < MOCK_REVIEW.rating ? COLORS.primary : 'transparent'}
                            />
                        ))}
                    </View>

                    {/* Review Text */}
                    <Text style={styles.reviewText}>{MOCK_REVIEW.reviewText}</Text>
                </View>

                {/* Smart Replies Section */}
                <View style={styles.smartRepliesSection}>
                    <View style={styles.smartRepliesHeader}>
                        <Sparkles size={20} color={COLORS.primary} />
                        <Text style={styles.smartRepliesTitle}>SMART REPLIES</Text>
                    </View>

                    <ScrollView
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        contentContainerStyle={styles.smartRepliesContainer}
                    >
                        {SMART_REPLIES.map((reply) => (
                            <TouchableOpacity
                                key={reply.id}
                                style={[
                                    styles.smartReplyChip,
                                    selectedReply === reply.id && styles.smartReplyChipActive,
                                ]}
                                onPress={() => {
                                    setSelectedReply(reply.id);
                                    setReplyText(reply.text);
                                }}
                                activeOpacity={0.8}
                            >
                                <Text
                                    style={[
                                        styles.smartReplyText,
                                        selectedReply === reply.id && styles.smartReplyTextActive,
                                    ]}
                                >
                                    {reply.text}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </ScrollView>
                </View>

                {/* Response Input Field */}
                <View style={styles.inputSection}>
                    <Text style={styles.inputLabel}>Your Response</Text>
                    <View style={styles.inputContainer}>
                        <TextInput
                            style={styles.textInput}
                            placeholder="Write a custom reply..."
                            placeholderTextColor={COLORS.textMuted}
                            value={replyText}
                            onChangeText={setReplyText}
                            multiline
                            numberOfLines={6}
                            textAlignVertical="top"
                        />
                        <TouchableOpacity style={styles.emojiButton} activeOpacity={0.7}>
                            <Smile size={20} color={COLORS.textSecondary} />
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Bottom Spacer */}
                <View style={styles.bottomSpacer} />
            </ScrollView>

            {/* Sticky Bottom Action Bar */}
            <View style={styles.footer}>
                <View style={styles.footerGradient} />
                <TouchableOpacity style={styles.postButton} activeOpacity={0.8}>
                    <Text style={styles.postButtonText}>Post Reply</Text>
                    <Send size={22} color="#000" />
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
        paddingVertical: 12,
        backgroundColor: COLORS.backgroundDark,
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
    headerSpacer: {
        width: 40,
    },
    content: {
        flex: 1,
    },
    contentContainer: {
        padding: 16,
        paddingBottom: 100,
    },
    reviewCard: {
        backgroundColor: COLORS.surfaceDark,
        borderRadius: 16,
        padding: 20,
        borderWidth: 1,
        borderColor: COLORS.surfaceBorder,
        marginBottom: 24,
    },
    reviewHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 16,
    },
    reviewUser: {
        flexDirection: 'row',
        gap: 12,
    },
    avatar: {
        width: 48,
        height: 48,
        borderRadius: 24,
        borderWidth: 1,
        borderColor: COLORS.surfaceBorder,
    },
    customerName: {
        fontSize: 16,
        fontWeight: '700',
        color: '#fff',
        marginBottom: 4,
    },
    timeAgo: {
        fontSize: 12,
        color: COLORS.textSecondary,
    },
    ratingBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 16,
        backgroundColor: COLORS.surfaceBorder,
        borderWidth: 1,
        borderColor: COLORS.white5,
    },
    ratingText: {
        fontSize: 14,
        fontWeight: '700',
        color: '#fff',
    },
    starsRow: {
        flexDirection: 'row',
        gap: 4,
        marginBottom: 12,
    },
    reviewText: {
        fontSize: 16,
        color: COLORS.textSecondary,
        lineHeight: 24,
    },
    smartRepliesSection: {
        marginBottom: 24,
    },
    smartRepliesHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        marginBottom: 12,
        paddingHorizontal: 4,
    },
    smartRepliesTitle: {
        fontSize: 14,
        fontWeight: '700',
        color: '#fff',
        letterSpacing: 0.5,
    },
    smartRepliesContainer: {
        gap: 12,
        paddingRight: 16,
    },
    smartReplyChip: {
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 20,
        backgroundColor: COLORS.surfaceDark,
        borderWidth: 1,
        borderColor: COLORS.surfaceBorder,
    },
    smartReplyChipActive: {
        backgroundColor: `${COLORS.primary}10`,
        borderColor: COLORS.primary,
    },
    smartReplyText: {
        fontSize: 14,
        fontWeight: '500',
        color: COLORS.textSecondary,
    },
    smartReplyTextActive: {
        color: COLORS.primary,
        fontWeight: '600',
    },
    inputSection: {
        marginBottom: 16,
    },
    inputLabel: {
        fontSize: 16,
        fontWeight: '500',
        color: '#fff',
        marginBottom: 12,
        marginLeft: 4,
    },
    inputContainer: {
        position: 'relative',
    },
    textInput: {
        backgroundColor: COLORS.surfaceDark,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: COLORS.surfaceBorder,
        padding: 20,
        paddingBottom: 60,
        color: '#fff',
        fontSize: 16,
        lineHeight: 24,
        minHeight: 240,
        textAlignVertical: 'top',
    },
    emojiButton: {
        position: 'absolute',
        bottom: 16,
        right: 16,
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: COLORS.surfaceBorder,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: COLORS.white5,
    },
    bottomSpacer: {
        height: 80,
    },
    footer: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
    },
    footerGradient: {
        height: 48,
        backgroundColor: 'transparent',
    },
    postButton: {
        backgroundColor: COLORS.backgroundDark,
        paddingHorizontal: 16,
        paddingBottom: 32,
        paddingTop: 8,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
    },
    postButtonText: {
        fontSize: 18,
        fontWeight: '700',
        color: COLORS.primary,
    },
});

export default ReplyReviewScreen;
