import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    ScrollView,
    TextInput,
    Image,
    Alert,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { OnboardingStackParamList } from '../../../navigation/OnboardingNavigator';
import { useTheme } from '../../../hooks/useTheme';
import DocumentPicker, { DocumentPickerResponse } from 'react-native-document-picker';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ChevronLeft, Upload, CheckCircle, FileText } from 'lucide-react-native';

type Props = NativeStackScreenProps<OnboardingStackParamList, 'BankTax'>;

export const BankTaxScreen: React.FC<Props> = ({ navigation, route }) => {
    const { colors, isDarkMode } = useTheme();
    // Safe unpacking of outletData usually passed from previous screen
    // For dev/testing if navigating directly, default to empty object
    const outletData = route.params?.outletData || {};

    const [bankDetails, setBankDetails] = useState({
        accountNumber: '',
        confirmAccountNumber: '',
        ifscCode: '',
        bankName: '', // Could be auto-populated from IFSC api in future
        beneficiaryName: '',
    });

    const [taxDetails, setTaxDetails] = useState({
        panNumber: '',
        gstNumber: '',
        fssaiNumber: '',
    });

    const [documents, setDocuments] = useState<{
        panCard: DocumentPickerResponse | null;
        cancelledCheque: DocumentPickerResponse | null;
        gstCert: DocumentPickerResponse | null;
        fssaiCert: DocumentPickerResponse | null;
    }>({
        panCard: null,
        cancelledCheque: null,
        gstCert: null,
        fssaiCert: null,
    });

    const pickDocument = async (type: keyof typeof documents) => {
        try {
            const result = await DocumentPicker.pickSingle({
                type: [DocumentPicker.types.images, DocumentPicker.types.pdf],
            });
            setDocuments(prev => ({ ...prev, [type]: result }));
        } catch (err) {
            if (!DocumentPicker.isCancel(err)) {
                Alert.alert('Error', 'Failed to pick document');
            }
        }
    };

    const validate = () => {
        if (!bankDetails.accountNumber || !bankDetails.ifscCode || !bankDetails.beneficiaryName) {
            Alert.alert('Missing Details', 'Please fill in all mandatory bank details.');
            return false;
        }
        if (bankDetails.accountNumber !== bankDetails.confirmAccountNumber) {
            Alert.alert('Mismatch', 'Account numbers do not match.');
            return false;
        }
        if (!taxDetails.panNumber || !taxDetails.fssaiNumber) {
            Alert.alert('Missing Details', 'PAN and FSSAI numbers are mandatory.');
            return false;
        }
        // TODO: Add strict regex validation for PAN/GST/IFSC
        return true;
    };

    const handleNext = () => {
        if (validate()) {
            const combinedData = {
                ...outletData,
                bankDetails,
                taxDetails,
                documents, // In real app, upload these first and pass URLs
            };
            navigation.navigate('CreateCategory', { outletData: combinedData });
        }
    };

    const renderUploadButton = (
        label: string,
        type: keyof typeof documents,
        optional = false
    ) => {
        const doc = documents[type];
        return (
            <View style={styles.uploadContainer}>
                <Text style={[styles.label, { color: colors.text }]}>
                    {label} {optional && <Text style={{ color: colors.textMuted }}>(Optional)</Text>}
                </Text>
                <TouchableOpacity
                    style={[
                        styles.uploadBox,
                        {
                            backgroundColor: isDarkMode ? 'rgba(255,255,255,0.05)' : '#F5F5F5',
                            borderColor: isDarkMode ? 'rgba(255,255,255,0.1)' : '#E5E5E5',
                        },
                    ]}
                    onPress={() => pickDocument(type)}>
                    {doc ? (
                        <View style={styles.uploadedContent}>
                            <CheckCircle size={24} color={colors.success} />
                            <Text style={[styles.fileName, { color: colors.text }]} numberOfLines={1}>
                                {doc.name}
                            </Text>
                            <Text style={[styles.fileSize, { color: colors.textMuted }]}>
                                {(doc.size ? doc.size / 1024 : 0).toFixed(1)} KB
                            </Text>
                        </View>
                    ) : (
                        <View style={styles.placeholderContent}>
                            <Upload size={24} color={colors.primary} />
                            <Text style={[styles.uploadText, { color: colors.primary }]}>Upload Document</Text>
                            <Text style={[styles.formatText, { color: colors.textMuted }]}>JPG, PNG, PDF</Text>
                        </View>
                    )}
                </TouchableOpacity>
            </View>
        );
    };

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
            <View style={styles.header}>
                <TouchableOpacity
                    onPress={() => navigation.goBack()}
                    style={[
                        styles.backButton,
                        { backgroundColor: isDarkMode ? 'rgba(255,255,255,0.1)' : '#E5E5E5' },
                    ]}>
                    <ChevronLeft size={24} color={colors.text} />
                </TouchableOpacity>
                <View style={styles.progressContainer}>
                    <View style={[styles.progresBar, { backgroundColor: isDarkMode ? '#333' : '#E5E5E5' }]}>
                        <View style={[styles.progressFill, { backgroundColor: colors.primary, width: '60%' }]} />
                    </View>
                    <Text style={[styles.stepText, { color: colors.textMuted }]}>Step 3 of 5</Text>
                </View>
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                <Text style={[styles.title, { color: colors.text }]}>Bank & Tax Details</Text>
                <Text style={[styles.subtitle, { color: colors.textMuted }]}>
                    We need these details to transfer your earnings.
                </Text>

                <View style={styles.section}>
                    <Text style={[styles.sectionTitle, { color: colors.primary }]}>Bank Information</Text>

                    <Text style={[styles.label, { color: colors.text }]}>Beneficiary Name</Text>
                    <TextInput
                        style={[
                            styles.input,
                            {
                                backgroundColor: isDarkMode ? 'rgba(255,255,255,0.05)' : '#F5F5F5',
                                borderColor: isDarkMode ? 'rgba(255,255,255,0.1)' : '#E5E5E5',
                                color: colors.text,
                            },
                        ]}
                        placeholder="As per bank records"
                        placeholderTextColor={colors.textMuted}
                        value={bankDetails.beneficiaryName}
                        onChangeText={t => setBankDetails(prev => ({ ...prev, beneficiaryName: t }))}
                    />

                    <Text style={[styles.label, { color: colors.text }]}>Account Number</Text>
                    <TextInput
                        style={[
                            styles.input,
                            {
                                backgroundColor: isDarkMode ? 'rgba(255,255,255,0.05)' : '#F5F5F5',
                                borderColor: isDarkMode ? 'rgba(255,255,255,0.1)' : '#E5E5E5',
                                color: colors.text,
                            },
                        ]}
                        placeholder="Enter account number"
                        placeholderTextColor={colors.textMuted}
                        keyboardType="number-pad"
                        value={bankDetails.accountNumber}
                        onChangeText={t => setBankDetails(prev => ({ ...prev, accountNumber: t }))}
                    />

                    <Text style={[styles.label, { color: colors.text }]}>Confirm Account Number</Text>
                    <TextInput
                        style={[
                            styles.input,
                            {
                                backgroundColor: isDarkMode ? 'rgba(255,255,255,0.05)' : '#F5F5F5',
                                borderColor: isDarkMode ? 'rgba(255,255,255,0.1)' : '#E5E5E5',
                                color: colors.text,
                            },
                        ]}
                        placeholder="Re-enter account number"
                        placeholderTextColor={colors.textMuted}
                        keyboardType="number-pad"
                        value={bankDetails.confirmAccountNumber}
                        onChangeText={t => setBankDetails(prev => ({ ...prev, confirmAccountNumber: t }))}
                    />

                    <Text style={[styles.label, { color: colors.text }]}>IFSC Code</Text>
                    <TextInput
                        style={[
                            styles.input,
                            {
                                backgroundColor: isDarkMode ? 'rgba(255,255,255,0.05)' : '#F5F5F5',
                                borderColor: isDarkMode ? 'rgba(255,255,255,0.1)' : '#E5E5E5',
                                color: colors.text,
                            },
                        ]}
                        placeholder="e.g. HDFC0001234"
                        placeholderTextColor={colors.textMuted}
                        autoCapitalize="characters"
                        value={bankDetails.ifscCode}
                        onChangeText={t => setBankDetails(prev => ({ ...prev, ifscCode: t }))}
                    />

                    {renderUploadButton('Cancelled Cheque / Passbook', 'cancelledCheque')}
                </View>

                <View style={styles.section}>
                    <Text style={[styles.sectionTitle, { color: colors.primary }]}>Tax & Legal</Text>

                    <Text style={[styles.label, { color: colors.text }]}>PAN Number</Text>
                    <TextInput
                        style={[
                            styles.input,
                            {
                                backgroundColor: isDarkMode ? 'rgba(255,255,255,0.05)' : '#F5F5F5',
                                borderColor: isDarkMode ? 'rgba(255,255,255,0.1)' : '#E5E5E5',
                                color: colors.text,
                            },
                        ]}
                        placeholder="e.g. ABCDE1234F"
                        placeholderTextColor={colors.textMuted}
                        autoCapitalize="characters"
                        maxLength={10}
                        value={taxDetails.panNumber}
                        onChangeText={t => setTaxDetails(prev => ({ ...prev, panNumber: t }))}
                    />
                    {renderUploadButton('PAN Card Image', 'panCard')}

                    <Text style={[styles.label, { color: colors.text }]}>FSSAI License Number</Text>
                    <TextInput
                        style={[
                            styles.input,
                            {
                                backgroundColor: isDarkMode ? 'rgba(255,255,255,0.05)' : '#F5F5F5',
                                borderColor: isDarkMode ? 'rgba(255,255,255,0.1)' : '#E5E5E5',
                                color: colors.text,
                            },
                        ]}
                        placeholder="14-digit license number"
                        placeholderTextColor={colors.textMuted}
                        keyboardType="number-pad"
                        maxLength={14}
                        value={taxDetails.fssaiNumber}
                        onChangeText={t => setTaxDetails(prev => ({ ...prev, fssaiNumber: t }))}
                    />
                    {renderUploadButton('FSSAI Certificate', 'fssaiCert')}

                    <Text style={[styles.label, { color: colors.text }]}>GST Number (Optional)</Text>
                    <TextInput
                        style={[
                            styles.input,
                            {
                                backgroundColor: isDarkMode ? 'rgba(255,255,255,0.05)' : '#F5F5F5',
                                borderColor: isDarkMode ? 'rgba(255,255,255,0.1)' : '#E5E5E5',
                                color: colors.text,
                            },
                        ]}
                        placeholder="e.g. 22AAAAA0000A1Z5"
                        placeholderTextColor={colors.textMuted}
                        autoCapitalize="characters"
                        maxLength={15}
                        value={taxDetails.gstNumber}
                        onChangeText={t => setTaxDetails(prev => ({ ...prev, gstNumber: t }))}
                    />
                    {renderUploadButton('GST Certificate', 'gstCert', true)}
                </View>

                <View style={styles.footerSpacing} />
            </ScrollView>

            <View style={[styles.footer, {
                backgroundColor: isDarkMode ? '#0D1F1F' : '#FFFFFF',
                borderColor: isDarkMode ? 'rgba(255,255,255,0.1)' : '#E5E5E5'
            }]}>
                <TouchableOpacity
                    style={[styles.nextButton, { backgroundColor: colors.primary }]}
                    onPress={handleNext}>
                    <Text style={styles.nextButtonText}>Save & Next</Text>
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
        paddingHorizontal: 20,
        paddingVertical: 15,
    },
    backButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
    },
    progressContainer: {
        flex: 1,
        marginLeft: 15,
    },
    progresBar: {
        height: 4,
        borderRadius: 2,
        marginBottom: 4,
        overflow: 'hidden',
    },
    progressFill: {
        height: '100%',
        borderRadius: 2,
    },
    stepText: {
        fontSize: 12,
        fontFamily: 'Inter-Medium',
    },
    scrollContent: {
        paddingHorizontal: 20,
        paddingBottom: 20,
    },
    title: {
        fontSize: 24,
        fontFamily: 'Outfit-Bold',
        marginBottom: 8,
    },
    subtitle: {
        fontSize: 14,
        fontFamily: 'Inter-Regular',
        marginBottom: 24,
    },
    section: {
        marginBottom: 24,
    },
    sectionTitle: {
        fontSize: 18,
        fontFamily: 'Outfit-SemiBold',
        marginBottom: 16,
    },
    label: {
        fontSize: 14,
        fontFamily: 'Inter-Medium',
        marginBottom: 8,
        marginTop: 4,
    },
    input: {
        borderWidth: 1,
        borderRadius: 12,
        paddingHorizontal: 16,
        paddingVertical: 12,
        fontSize: 16,
        fontFamily: 'Inter-Regular',
        marginBottom: 16,
    },
    uploadContainer: {
        marginTop: 8,
        marginBottom: 20,
    },
    uploadBox: {
        borderWidth: 1,
        borderStyle: 'dashed',
        borderRadius: 12,
        height: 120,
        justifyContent: 'center',
        alignItems: 'center',
        overflow: 'hidden',
    },
    uploadText: {
        fontSize: 14,
        fontFamily: 'Inter-SemiBold',
        marginTop: 8,
        marginBottom: 4,
    },
    formatText: {
        fontSize: 12,
        fontFamily: 'Inter-Regular',
    },
    uploadedContent: {
        alignItems: 'center',
        width: '100%',
        padding: 10,
    },
    placeholderContent: {
        alignItems: 'center',
    },
    fileName: {
        fontSize: 14,
        fontFamily: 'Inter-Medium',
        marginTop: 8,
        marginBottom: 4,
        textAlign: 'center',
    },
    fileSize: {
        fontSize: 12,
    },
    footer: {
        padding: 20,
        borderTopWidth: 1,
    },
    footerSpacing: {
        height: 20,
    },
    nextButton: {
        height: 50,
        borderRadius: 25,
        justifyContent: 'center',
        alignItems: 'center',
    },
    nextButtonText: {
        color: '#000000',
        fontSize: 16,
        fontFamily: 'Outfit-Bold',
    },
});
