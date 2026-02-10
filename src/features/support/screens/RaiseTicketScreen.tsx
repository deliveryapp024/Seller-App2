import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    TextInput,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '../../../hooks/useTheme';
import {
    ArrowLeft,
    ChevronDown,
    Camera,
    X,
    Zap,
} from 'lucide-react-native';

// Design tokens
const COLORS = {
    primary: '#00e5ff',
    backgroundDark: '#000000',
    surfaceDark: '#121212',
    cardDark: '#1A1A1A',
    borderDark: '#2A2A2A',
    amber: '#FFAB00',
    textPrimary: '#ffffff',
    textSecondary: '#9ca3af',
    textMuted: '#6b7280',
    success: '#22c55e',
    white5: 'rgba(255,255,255,0.05)',
    white10: 'rgba(255,255,255,0.1)',
};

// Mock issue categories
const ISSUE_CATEGORIES = [
    { value: '', label: 'Select an issue type' },
    { value: 'order_dispute', label: 'Order Dispute' },
    { value: 'menu_update', label: 'Menu Issue' },
    { value: 'device_hardware', label: 'Hardware / Tablet' },
    { value: 'payouts', label: 'Payouts & Finance' },
    { value: 'customer_feedback', label: 'Customer Feedback' },
    { value: 'other', label: 'Other' },
];

// Mock attached file
interface AttachedFile {
    id: string;
    name: string;
    size: string;
}

export const RaiseTicketScreen: React.FC = () => {
    const navigation = useNavigation();
    const { colors, isDarkMode } = useTheme();
    const [selectedCategory, setSelectedCategory] = useState('');
    const [description, setDescription] = useState('');
    const [attachedFiles, setAttachedFiles] = useState<AttachedFile[]>([]);

    const removeFile = (fileId: string) => {
        setAttachedFiles(attachedFiles.filter((f) => f.id !== fileId));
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
                <Text style={styles.title}>Contact Support</Text>
                <View style={styles.headerSpacer} />
            </View>

            <ScrollView
                style={styles.content}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.contentContainer}
            >
                {/* Issue Category Section */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>What can we help with?</Text>
                    <View style={styles.selectContainer}>
                        <TouchableOpacity style={styles.select} activeOpacity={0.8}>
                            <Text
                                style={[
                                    styles.selectText,
                                    !selectedCategory && styles.selectTextPlaceholder,
                                ]}
                            >
                                {selectedCategory
                                    ? ISSUE_CATEGORIES.find(
                                          (c) => c.value === selectedCategory
                                      )?.label
                                    : 'Select an issue type'}
                            </Text>
                            <ChevronDown size={20} color={COLORS.textSecondary} />
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Details Section */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Details</Text>
                    <View style={styles.textAreaContainer}>
                        <TextInput
                            style={styles.textArea}
                            multiline
                            numberOfLines={6}
                            placeholder="Tell us more about the problem. Include order IDs if applicable."
                            placeholderTextColor={COLORS.textMuted}
                            value={description}
                            onChangeText={setDescription}
                            textAlignVertical="top"
                        />
                    </View>
                </View>

                {/* Media Upload Section */}
                <View style={styles.section}>
                    <View style={styles.uploadHeader}>
                        <Text style={styles.sectionTitle}>Attachments</Text>
                        <Text style={styles.optionalText}>Optional</Text>
                    </View>

                    <TouchableOpacity style={styles.uploadArea} activeOpacity={0.8}>
                        <View style={styles.uploadIconContainer}>
                            <Camera size={24} color={COLORS.primary} />
                        </View>
                        <View style={styles.uploadTextContainer}>
                            <Text style={styles.uploadTitle}>
                                Tap to upload evidence
                            </Text>
                            <Text style={styles.uploadSubtitle}>
                                Screenshots or video (Max 50MB)
                            </Text>
                        </View>
                    </TouchableOpacity>

                    {/* Attached Files */}
                    {attachedFiles.map((file) => (
                        <View key={file.id} style={styles.attachedFile}>
                            <View style={styles.fileThumbnail} />
                            <View style={styles.fileInfo}>
                                <Text style={styles.fileName}>{file.name}</Text>
                                <Text style={styles.fileSize}>{file.size}</Text>
                            </View>
                            <TouchableOpacity
                                style={styles.removeFileBtn}
                                onPress={() => removeFile(file.id)}
                            >
                                <X size={20} color={COLORS.textMuted} />
                            </TouchableOpacity>
                        </View>
                    ))}
                </View>

                {/* Bottom Spacer */}
                <View style={styles.bottomSpacer} />
            </ScrollView>

            {/* Footer */}
            <View style={styles.footer}>
                <View style={styles.responseTime}>
                    <Zap size={16} color={COLORS.success} />
                    <Text style={styles.responseTimeText}>
                        Typical response time:{" "}
                        <Text style={styles.responseTimeHighlight}>&lt; 15 mins</Text>
                    </Text>
                </View>
                <TouchableOpacity style={styles.submitBtn} activeOpacity={0.8}>
                    <Text style={styles.submitBtnText}>Submit Ticket</Text>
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
        paddingTop: 48,
        paddingBottom: 12,
    },
    backBtn: {
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
    },
    title: {
        fontSize: 18,
        fontWeight: '700',
        color: COLORS.textPrimary,
    },
    headerSpacer: {
        width: 40,
    },
    content: {
        flex: 1,
    },
    contentContainer: {
        paddingHorizontal: 16,
        paddingTop: 24,
    },
    section: {
        marginBottom: 32,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: COLORS.textPrimary,
        marginBottom: 12,
    },
    selectContainer: {
        position: 'relative',
    },
    select: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: COLORS.surfaceDark,
        borderRadius: 16,
        paddingHorizontal: 16,
        paddingVertical: 16,
        borderWidth: 1,
        borderColor: COLORS.white10,
    },
    selectText: {
        fontSize: 16,
        fontWeight: '500',
        color: COLORS.textPrimary,
    },
    selectTextPlaceholder: {
        color: COLORS.textMuted,
    },
    textAreaContainer: {
        position: 'relative',
    },
    textArea: {
        minHeight: 160,
        backgroundColor: COLORS.surfaceDark,
        borderRadius: 16,
        padding: 16,
        borderWidth: 1,
        borderColor: COLORS.white10,
        fontSize: 16,
        color: COLORS.textPrimary,
        lineHeight: 24,
    },
    uploadHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 12,
    },
    optionalText: {
        fontSize: 14,
        fontWeight: '500',
        color: COLORS.textSecondary,
    },
    uploadArea: {
        borderWidth: 2,
        borderStyle: 'dashed',
        borderColor: COLORS.borderDark,
        borderRadius: 16,
        paddingVertical: 32,
        alignItems: 'center',
        backgroundColor: COLORS.surfaceDark,
    },
    uploadIconContainer: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: COLORS.cardDark,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 12,
    },
    uploadTextContainer: {
        alignItems: 'center',
    },
    uploadTitle: {
        fontSize: 14,
        fontWeight: '600',
        color: COLORS.textPrimary,
        marginBottom: 4,
    },
    uploadSubtitle: {
        fontSize: 12,
        color: COLORS.textSecondary,
    },
    attachedFile: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.surfaceDark,
        borderRadius: 12,
        padding: 12,
        marginTop: 12,
        borderWidth: 1,
        borderColor: COLORS.white10,
    },
    fileThumbnail: {
        width: 40,
        height: 40,
        borderRadius: 8,
        backgroundColor: COLORS.borderDark,
    },
    fileInfo: {
        flex: 1,
        marginLeft: 12,
    },
    fileName: {
        fontSize: 14,
        fontWeight: '500',
        color: COLORS.textPrimary,
    },
    fileSize: {
        fontSize: 12,
        color: COLORS.textSecondary,
        marginTop: 2,
    },
    removeFileBtn: {
        padding: 8,
    },
    bottomSpacer: {
        height: 120,
    },
    footer: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: `${COLORS.backgroundDark}F2`,
        paddingHorizontal: 16,
        paddingTop: 8,
        paddingBottom: 32,
    },
    responseTime: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        marginBottom: 16,
    },
    responseTimeText: {
        fontSize: 12,
        fontWeight: '500',
        color: COLORS.textSecondary,
    },
    responseTimeHighlight: {
        color: COLORS.textPrimary,
    },
    submitBtn: {
        backgroundColor: COLORS.primary,
        borderRadius: 28,
        paddingVertical: 16,
        alignItems: 'center',
    },
    submitBtnText: {
        fontSize: 16,
        fontWeight: '700',
        color: COLORS.backgroundDark,
        letterSpacing: 0.5,
    },
});

export default RaiseTicketScreen;
