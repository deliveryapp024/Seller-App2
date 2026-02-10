import React, { useState, useRef } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    TextInput,
    Image,
    KeyboardAvoidingView,
    Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '../../../hooks/useTheme';
import {
    ArrowLeft,
    PlusCircle,
    Smile,
    ArrowUp,
    CheckCheck,
    Clock,
} from 'lucide-react-native';

// Design tokens
const COLORS = {
    primary: '#00e5ff',
    backgroundDark: '#000000',
    surfaceDark: '#121212',
    cardDark: '#1A1A1A',
    borderDark: '#2A2A2A',
    bubbleAgent: '#27272a',
    amber: '#FFAB00',
    textPrimary: '#ffffff',
    textSecondary: '#9ca3af',
    textMuted: '#6b7280',
    success: '#22c55e',
    white5: 'rgba(255,255,255,0.05)',
    white10: 'rgba(255,255,255,0.1)',
};

// Types
interface Message {
    id: string;
    type: 'agent' | 'user';
    text?: string;
    image?: string;
    timestamp: string;
    agentName?: string;
    status?: 'sent' | 'delivered' | 'read';
}

// Mock messages data
const MOCK_MESSAGES: Message[] = [
    {
        id: '1',
        type: 'agent',
        text: 'Hello! I see you have a question about Order #4922. How can I help?',
        timestamp: '10:24 AM',
        agentName: 'Agent Sarah',
    },
    {
        id: '2',
        type: 'user',
        text: "The driver hasn't arrived yet and the food is getting cold.",
        timestamp: '10:25 AM',
        status: 'read',
    },
    {
        id: '3',
        type: 'agent',
        text: 'I apologize for the delay. Let me track that for you immediately.',
        timestamp: '10:26 AM',
        agentName: 'Agent Sarah',
    },
    {
        id: '4',
        type: 'user',
        text: "It's been ready for 20 mins.",
        image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&h=300&fit=crop',
        timestamp: '10:28 AM',
        status: 'read',
    },
];

export const LiveChatScreen: React.FC = () => {
    const navigation = useNavigation();
    const { colors, isDarkMode } = useTheme();
    const [messageText, setMessageText] = useState('');
    const [messages] = useState<Message[]>(MOCK_MESSAGES);
    const [isTyping, setIsTyping] = useState(true);
    const scrollViewRef = useRef<ScrollView>(null);

    const renderMessage = (message: Message) => {
        if (message.type === 'agent') {
            return (
                <View key={message.id} style={styles.agentMessageContainer}>
                    <View style={styles.agentAvatar}>
                        <Image
                            source={{
                                uri: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face',
                            }}
                            style={styles.agentAvatarImage}
                        />
                    </View>
                    <View style={styles.agentMessageContent}>
                        <Text style={styles.agentName}>{message.agentName}</Text>
                        <View style={styles.agentBubble}>
                            {message.image && (
                                <Image
                                    source={{ uri: message.image }}
                                    style={styles.messageImage}
                                />
                            )}
                            {message.text && (
                                <Text style={styles.agentMessageText}>
                                    {message.text}
                                </Text>
                            )}
                        </View>
                        <Text style={styles.messageTime}>{message.timestamp}</Text>
                    </View>
                </View>
            );
        } else {
            return (
                <View key={message.id} style={styles.userMessageContainer}>
                    <View style={styles.userMessageContent}>
                        <View style={styles.userBubble}>
                            {message.image && (
                                <Image
                                    source={{ uri: message.image }}
                                    style={styles.messageImage}
                                />
                            )}
                            {message.text && (
                                <Text style={styles.userMessageText}>
                                    {message.text}
                                </Text>
                            )}
                        </View>
                        <View style={styles.userMessageMeta}>
                            <Text style={styles.messageTime}>{message.timestamp}</Text>
                            <CheckCheck size={14} color={COLORS.primary} />
                        </View>
                    </View>
                </View>
            );
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity
                    onPress={() => navigation.goBack()}
                    style={styles.backBtn}
                >
                    <ArrowLeft size={24} color={COLORS.textPrimary} />
                </TouchableOpacity>
                <View style={styles.headerCenter}>
                    <Text style={styles.title}>Live Support</Text>
                    <View style={styles.onlineIndicator}>
                        <View style={styles.onlineDot}>
                            <View style={styles.onlineDotInner} />
                            <View style={styles.onlineDotPulse} />
                        </View>
                        <Text style={styles.onlineText}>Online</Text>
                    </View>
                </View>
                <TouchableOpacity style={styles.resolveBtn}>
                    <Text style={styles.resolveBtnText}>Resolve</Text>
                </TouchableOpacity>
            </View>

            {/* Wait Time Banner */}
            <View style={styles.waitTimeBanner}>
                <Clock size={18} color={COLORS.amber} />
                <Text style={styles.waitTimeText}>
                    High volume today. Expected wait: &lt; 2 mins.
                </Text>
            </View>

            {/* Chat Area */}
            <ScrollView
                ref={scrollViewRef}
                style={styles.chatContainer}
                contentContainerStyle={styles.chatContent}
                showsVerticalScrollIndicator={false}
            >
                {/* Time Divider */}
                <View style={styles.timeDivider}>
                    <Text style={styles.timeDividerText}>Today, 10:23 AM</Text>
                </View>

                {/* Messages */}
                {messages.map(renderMessage)}

                {/* Typing Indicator */}
                {isTyping && (
                    <View style={styles.typingContainer}>
                        <View style={styles.agentAvatar}>
                            <Image
                                source={{
                                    uri: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face',
                                }}
                                style={styles.agentAvatarImage}
                            />
                        </View>
                        <View style={styles.typingBubble}>
                            <View style={styles.typingDots}>
                                <View style={styles.typingDot} />
                                <View style={[styles.typingDot, styles.typingDotDelay1]} />
                                <View style={[styles.typingDot, styles.typingDotDelay2]} />
                            </View>
                        </View>
                    </View>
                )}
            </ScrollView>

            {/* Input Area */}
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
            >
                <View style={styles.inputContainer}>
                    <TouchableOpacity style={styles.attachBtn}>
                        <PlusCircle size={24} color={COLORS.textSecondary} />
                    </TouchableOpacity>
                    <View style={styles.inputWrapper}>
                        <TextInput
                            style={styles.textInput}
                            placeholder="Type your message..."
                            placeholderTextColor={COLORS.textMuted}
                            value={messageText}
                            onChangeText={setMessageText}
                            multiline
                            maxLength={500}
                        />
                        <TouchableOpacity style={styles.emojiBtn}>
                            <Smile size={20} color={COLORS.textSecondary} />
                        </TouchableOpacity>
                    </View>
                    <TouchableOpacity
                        style={[
                            styles.sendBtn,
                            !messageText.trim() && styles.sendBtnDisabled,
                        ]}
                        disabled={!messageText.trim()}
                    >
                        <ArrowUp size={24} color={COLORS.backgroundDark} />
                    </TouchableOpacity>
                </View>
            </KeyboardAvoidingView>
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
        borderBottomWidth: 1,
        borderBottomColor: COLORS.borderDark,
    },
    backBtn: {
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
    },
    headerCenter: {
        alignItems: 'center',
    },
    title: {
        fontSize: 16,
        fontWeight: '700',
        color: COLORS.textPrimary,
    },
    onlineIndicator: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        marginTop: 2,
    },
    onlineDot: {
        position: 'relative',
        width: 8,
        height: 8,
    },
    onlineDotInner: {
        position: 'absolute',
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: COLORS.primary,
    },
    onlineDotPulse: {
        position: 'absolute',
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: COLORS.primary,
        opacity: 0.4,
    },
    onlineText: {
        fontSize: 12,
        fontWeight: '500',
        color: COLORS.textSecondary,
    },
    resolveBtn: {
        paddingHorizontal: 8,
        paddingVertical: 4,
    },
    resolveBtnText: {
        fontSize: 14,
        fontWeight: '700',
        color: COLORS.primary,
    },
    waitTimeBanner: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        backgroundColor: `${COLORS.amber}10`,
        paddingVertical: 8,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.borderDark,
    },
    waitTimeText: {
        fontSize: 12,
        fontWeight: '500',
        color: `${COLORS.amber}CC`,
    },
    chatContainer: {
        flex: 1,
    },
    chatContent: {
        padding: 16,
        gap: 24,
    },
    timeDivider: {
        alignItems: 'center',
        marginVertical: 8,
    },
    timeDividerText: {
        fontSize: 10,
        fontWeight: '500',
        color: COLORS.textMuted,
        textTransform: 'uppercase',
        letterSpacing: 1,
        backgroundColor: COLORS.surfaceDark,
        paddingHorizontal: 12,
        paddingVertical: 4,
        borderRadius: 12,
    },
    agentMessageContainer: {
        flexDirection: 'row',
        gap: 12,
    },
    agentAvatar: {
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: COLORS.borderDark,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: COLORS.borderDark,
    },
    agentAvatarImage: {
        width: '100%',
        height: '100%',
    },
    agentMessageContent: {
        flex: 1,
        maxWidth: '80%',
    },
    agentName: {
        fontSize: 12,
        color: COLORS.textSecondary,
        marginBottom: 4,
        marginLeft: 4,
    },
    agentBubble: {
        backgroundColor: COLORS.bubbleAgent,
        borderRadius: 20,
        borderBottomLeftRadius: 4,
        padding: 12,
        gap: 8,
    },
    agentMessageText: {
        fontSize: 14,
        lineHeight: 20,
        color: COLORS.textPrimary,
    },
    userMessageContainer: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
    },
    userMessageContent: {
        maxWidth: '80%',
        alignItems: 'flex-end',
    },
    userBubble: {
        backgroundColor: COLORS.primary,
        borderRadius: 20,
        borderBottomRightRadius: 4,
        padding: 12,
        gap: 8,
    },
    userMessageText: {
        fontSize: 14,
        lineHeight: 20,
        color: COLORS.backgroundDark,
        fontWeight: '500',
    },
    messageImage: {
        width: '100%',
        height: 128,
        borderRadius: 12,
    },
    messageTime: {
        fontSize: 10,
        color: COLORS.textMuted,
        marginTop: 4,
        marginLeft: 4,
    },
    userMessageMeta: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
        marginTop: 2,
    },
    typingContainer: {
        flexDirection: 'row',
        gap: 12,
    },
    typingBubble: {
        backgroundColor: COLORS.bubbleAgent,
        borderRadius: 20,
        borderBottomLeftRadius: 4,
        paddingHorizontal: 16,
        paddingVertical: 12,
        height: 44,
        justifyContent: 'center',
    },
    typingDots: {
        flexDirection: 'row',
        gap: 4,
    },
    typingDot: {
        width: 6,
        height: 6,
        borderRadius: 3,
        backgroundColor: COLORS.primary,
    },
    typingDotDelay1: {
        opacity: 0.6,
    },
    typingDotDelay2: {
        opacity: 0.3,
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'flex-end',
        gap: 8,
        paddingHorizontal: 16,
        paddingVertical: 12,
        borderTopWidth: 1,
        borderTopColor: COLORS.borderDark,
        backgroundColor: COLORS.backgroundDark,
    },
    attachBtn: {
        padding: 8,
        borderRadius: 20,
    },
    inputWrapper: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'flex-end',
        backgroundColor: COLORS.surfaceDark,
        borderRadius: 20,
        paddingHorizontal: 16,
        paddingVertical: 10,
        maxHeight: 120,
    },
    textInput: {
        flex: 1,
        fontSize: 14,
        color: COLORS.textPrimary,
        maxHeight: 100,
        paddingTop: 4,
        paddingBottom: 4,
    },
    emojiBtn: {
        padding: 4,
        marginLeft: 8,
    },
    sendBtn: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: COLORS.primary,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 4,
    },
    sendBtnDisabled: {
        backgroundColor: COLORS.borderDark,
        shadowOpacity: 0,
    },
});

export default LiveChatScreen;
