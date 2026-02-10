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
    Camera,
    X,
    Plus,
    MapPin,
    ArrowRight,
} from 'lucide-react-native';

// Design tokens - Using #00e5ff as specified
const COLORS = {
    primary: '#00e5ff',
    backgroundDark: '#000000',
    surfaceDark: '#121212',
    cardDark: '#162929',
    borderDark: '#2A2A2A',
    textPrimary: '#ffffff',
    textSecondary: '#9ca3af',
    textMuted: '#6b7280',
    white5: 'rgba(255,255,255,0.05)',
    white10: 'rgba(255,255,255,0.1)',
};

// Mock data
const CUISINE_TAGS = [
    { id: '1', name: 'American', isActive: true },
    { id: '2', name: 'Burgers', isActive: true },
    { id: '3', name: 'Fast Food', isActive: false },
    { id: '4', name: 'Grill', isActive: false },
];

export const EditProfileScreen: React.FC = () => {
    const navigation = useNavigation();
    const { colors, isDarkMode } = useTheme();
    const [restaurantName, setRestaurantName] = useState('The Burger Joint');
    const [description, setDescription] = useState('Premium hand-smashed burgers made with 100% wagyu beef. Open late for all your cravings.');
    const [tags, setTags] = useState(CUISINE_TAGS);

    const toggleTag = (id: string) => {
        setTags(tags.map(tag => 
            tag.id === id ? { ...tag, isActive: !tag.isActive } : tag
        ));
    };

    return (
        <SafeAreaView style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity 
                    onPress={() => navigation.goBack()}
                    activeOpacity={0.7}
                >
                    <Text style={styles.cancelButton}>Cancel</Text>
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Edit Profile</Text>
                <View style={styles.headerSpacer} />
            </View>

            <ScrollView
                style={styles.content}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.contentContainer}
            >
                {/* Branding & Media Section */}
                <View style={styles.section}>
                    <Text style={styles.sectionLabel}>BRANDING & MEDIA</Text>
                    
                    {/* Cover Image */}
                    <View style={styles.coverContainer}>
                        <Image
                            source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDWZaM01hyP1kZqAFAqKmfhd1M583H7yO04zV5oBOln74QxRpCVyr9A1jT0yfle_gIaKomk4goMDlKdG3lnK5ar_Cx2g4bJArJCOOjct537rJLZcshbZOTnsHnICzm7_6flv9nbkRdg8ABk4kw5aJhNmD8ZS_5feCByAtx-ip9LiOjCcvXYF2SPewLy_VrJGjMf838wVl9m8v6gH-EJXgj_yIUmCYAG7HHgKRyFX6BgSWd5C3s_qphpJAnu0QFkcN0uKyGxeCsi2uo' }}
                            style={styles.coverImage}
                        />
                        <View style={styles.coverOverlay} />
                        
                        <TouchableOpacity style={styles.editCoverButton} activeOpacity={0.8}>
                            <View style={styles.editIconContainer}>
                                <Camera size={24} color="#fff" />
                            </View>
                            <Text style={styles.editCoverText}>Edit Cover</Text>
                        </TouchableOpacity>

                        {/* Logo Avatar */}
                        <View style={styles.logoContainer}>
                            <View style={styles.logoWrapper}>
                                <Image
                                    source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAQqisYPFYr3i5ulVKOtloY-4yLaqbXfCDPa8QB6IY3EhpZccyuHgx8f10H42pDH8D_qF6hNsuLXC1Cxz3skYtq2_MMtXQEcUaUVwPqMUHuXPKTjUZeHUVI0vLzx2G4RWBLvgZradNNGtQ1lNtq2S_jbSaqGGHb6hO5BaKSQt7briG1qjUOwjz2ndKfFJd0IMSPMBguDcwzEk-ja9qqv8KjrvtmeJu62h2pAUJCV3fvJq8iWrRZY_FK2obKIKv1WdNv9xA3zaZfNpw' }}
                                    style={styles.logoImage}
                                />
                                <TouchableOpacity style={styles.editLogoButton} activeOpacity={0.8}>
                                    <Camera size={16} color="#fff" />
                                </TouchableOpacity>
                            </View>
                        </View>
                    </View>
                </View>

                {/* Spacer for logo overflow */}
                <View style={styles.logoSpacer} />

                {/* Basic Info Section */}
                <View style={styles.section}>
                    <Text style={styles.sectionLabel}>BASIC INFO</Text>
                    
                    <View style={styles.inputsContainer}>
                        {/* Restaurant Name */}
                        <View style={styles.inputGroup}>
                            <Text style={styles.inputLabel}>RESTAURANT NAME</Text>
                            <TextInput
                                style={styles.input}
                                value={restaurantName}
                                onChangeText={setRestaurantName}
                                placeholder="Restaurant Name"
                                placeholderTextColor={COLORS.textMuted}
                            />
                        </View>

                        {/* Description */}
                        <View style={styles.inputGroup}>
                            <Text style={styles.inputLabel}>SHORT DESCRIPTION</Text>
                            <TextInput
                                style={[styles.input, styles.textArea]}
                                value={description}
                                onChangeText={setDescription}
                                placeholder="Description"
                                placeholderTextColor={COLORS.textMuted}
                                multiline
                                numberOfLines={3}
                                textAlignVertical="top"
                            />
                        </View>
                    </View>

                    {/* Cuisine Tags */}
                    <View style={styles.tagsSection}>
                        <Text style={styles.inputLabel}>PRIMARY CUISINE</Text>
                        <View style={styles.tagsContainer}>
                            {tags.map((tag) => (
                                <TouchableOpacity
                                    key={tag.id}
                                    style={[
                                        styles.tag,
                                        tag.isActive && styles.tagActive,
                                    ]}
                                    onPress={() => toggleTag(tag.id)}
                                    activeOpacity={0.8}
                                >
                                    <Text style={[
                                        styles.tagText,
                                        tag.isActive && styles.tagTextActive,
                                    ]}>
                                        {tag.name}
                                    </Text>
                                    {tag.isActive ? (
                                        <X size={14} color="#000" />
                                    ) : (
                                        <Plus size={14} color={COLORS.textSecondary} />
                                    )}
                                </TouchableOpacity>
                            ))}
                        </View>
                    </View>
                </View>

                {/* Divider */}
                <View style={styles.divider} />

                {/* Location Section */}
                <View style={styles.section}>
                    <View style={styles.locationHeader}>
                        <Text style={styles.sectionLabel}>LOCATION & PIN</Text>
                        <TouchableOpacity activeOpacity={0.7}>
                            <Text style={styles.editAddressLink}>Edit Address</Text>
                        </TouchableOpacity>
                    </View>

                    <View style={styles.mapContainer}>
                        <Image
                            source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDEyQn20dsZiQyJOrsPsU7fUpzSlrvO-P3mACf2lL4AtziYf26JxT8zKobwnkm4zW6H075hW-j75Y7Wn-_IBn_GixkvfGigpa0CeZ0npozn-5GgZOSXiwysh1jcqCZYqkzyW2ogN8dCVvEiBwB8zcTN3-tUynX7GYbWwXHuIDmf2h2Y69p69AKTtLMSW5VfyhRouE2RF323Ggw0lyh1CPH5v4VoTL7HcD4ijLPBT3yZsB1Soh9BrAy1W4AsLE9usvFCVTprz368M9U' }}
                            style={styles.mapImage}
                        />
                        <View style={styles.mapOverlay} />

                        {/* Pin Marker */}
                        <View style={styles.pinContainer}>
                            <View style={styles.pinMarker}>
                                <MapPin size={20} color="#000" fill={COLORS.primary} />
                            </View>
                            <View style={styles.pinShadow} />
                        </View>

                        {/* Address Overlay */}
                        <View style={styles.addressOverlay}>
                            <View>
                                <Text style={styles.addressLine1}>1248 W 4th St</Text>
                                <Text style={styles.addressLine2}>Los Angeles, CA 90017</Text>
                            </View>
                            <TouchableOpacity style={styles.adjustPinButton} activeOpacity={0.8}>
                                <MapPin size={14} color="#fff" />
                                <Text style={styles.adjustPinText}>Adjust Pin</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>

                {/* Bottom Spacer */}
                <View style={styles.bottomSpacer} />
            </ScrollView>

            {/* Sticky Footer */}
            <View style={styles.footer}>
                <TouchableOpacity style={styles.saveButton} activeOpacity={0.8}>
                    <Text style={styles.saveButtonText}>Save Changes</Text>
                    <ArrowRight size={20} color="#000" />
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
        backgroundColor: `${COLORS.backgroundDark}E6`,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.white5,
    },
    cancelButton: {
        fontSize: 16,
        fontWeight: '500',
        color: COLORS.textSecondary,
        width: 60,
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#fff',
        flex: 1,
        textAlign: 'center',
    },
    headerSpacer: {
        width: 60,
    },
    content: {
        flex: 1,
    },
    contentContainer: {
        paddingBottom: 100,
    },
    section: {
        paddingHorizontal: 16,
        marginTop: 24,
    },
    sectionLabel: {
        fontSize: 12,
        fontWeight: '700',
        color: COLORS.textSecondary,
        letterSpacing: 0.5,
        marginBottom: 12,
    },
    coverContainer: {
        position: 'relative',
        height: 192,
        borderRadius: 16,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: COLORS.white10,
    },
    coverImage: {
        width: '100%',
        height: '100%',
    },
    coverOverlay: {
        position: 'absolute',
        inset: 0,
        backgroundColor: 'rgba(0,0,0,0.4)',
    },
    editCoverButton: {
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: [{ translateX: -40 }, { translateY: -30 }],
        alignItems: 'center',
        gap: 8,
    },
    editIconContainer: {
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: 'rgba(255,255,255,0.2)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    editCoverText: {
        fontSize: 14,
        fontWeight: '500',
        color: '#fff',
        textShadowColor: 'rgba(0,0,0,0.5)',
        textShadowOffset: { width: 0, height: 1 },
        textShadowRadius: 2,
    },
    logoContainer: {
        position: 'absolute',
        bottom: -40,
        left: 16,
    },
    logoWrapper: {
        width: 96,
        height: 96,
        borderRadius: 48,
        borderWidth: 4,
        borderColor: COLORS.backgroundDark,
        backgroundColor: COLORS.surfaceDark,
        overflow: 'hidden',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 8,
    },
    logoImage: {
        width: '100%',
        height: '100%',
    },
    editLogoButton: {
        position: 'absolute',
        inset: 0,
        backgroundColor: 'rgba(0,0,0,0.4)',
        justifyContent: 'center',
        alignItems: 'center',
        opacity: 0,
    },
    logoSpacer: {
        height: 48,
    },
    inputsContainer: {
        gap: 16,
    },
    inputGroup: {
        backgroundColor: COLORS.cardDark,
        borderRadius: 12,
        padding: 16,
        borderWidth: 1,
        borderColor: COLORS.white5,
    },
    inputLabel: {
        fontSize: 10,
        fontWeight: '700',
        color: COLORS.textSecondary,
        letterSpacing: 0.5,
        marginBottom: 4,
    },
    input: {
        fontSize: 16,
        fontWeight: '500',
        color: '#fff',
        padding: 0,
    },
    textArea: {
        minHeight: 60,
        textAlignVertical: 'top',
    },
    tagsSection: {
        marginTop: 24,
    },
    tagsContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
    },
    tag: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 16,
        backgroundColor: COLORS.white5,
        borderWidth: 1,
        borderColor: COLORS.white5,
    },
    tagActive: {
        backgroundColor: COLORS.primary,
        borderColor: COLORS.primary,
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.3,
        shadowRadius: 10,
        elevation: 4,
    },
    tagText: {
        fontSize: 14,
        fontWeight: '500',
        color: COLORS.textSecondary,
    },
    tagTextActive: {
        color: '#000',
        fontWeight: '600',
    },
    divider: {
        height: 1,
        backgroundColor: COLORS.white5,
        marginHorizontal: 16,
        marginVertical: 32,
    },
    locationHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 12,
    },
    editAddressLink: {
        fontSize: 12,
        fontWeight: '700',
        color: COLORS.primary,
    },
    mapContainer: {
        height: 200,
        borderRadius: 16,
        overflow: 'hidden',
        position: 'relative',
        borderWidth: 1,
        borderColor: COLORS.white10,
    },
    mapImage: {
        width: '100%',
        height: '100%',
        opacity: 0.8,
    },
    mapOverlay: {
        position: 'absolute',
        inset: 0,
        backgroundColor: 'rgba(0,0,0,0.3)',
    },
    pinContainer: {
        position: 'absolute',
        top: '40%',
        left: '50%',
        transform: [{ translateX: -16 }, { translateY: -32 }],
        alignItems: 'center',
    },
    pinMarker: {
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: COLORS.primary,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.6,
        shadowRadius: 10,
        elevation: 8,
    },
    pinShadow: {
        width: 12,
        height: 4,
        borderRadius: 2,
        backgroundColor: 'rgba(0,0,0,0.5)',
        marginTop: 4,
        filter: 'blur(2px)',
    },
    addressOverlay: {
        position: 'absolute',
        bottom: 12,
        left: 12,
        right: 12,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-end',
    },
    addressLine1: {
        fontSize: 14,
        fontWeight: '700',
        color: '#fff',
    },
    addressLine2: {
        fontSize: 12,
        color: COLORS.textSecondary,
        marginTop: 2,
    },
    adjustPinButton: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
        paddingHorizontal: 10,
        paddingVertical: 6,
        borderRadius: 8,
        backgroundColor: 'rgba(255,255,255,0.1)',
        borderWidth: 1,
        borderColor: COLORS.white10,
    },
    adjustPinText: {
        fontSize: 12,
        fontWeight: '500',
        color: '#fff',
    },
    bottomSpacer: {
        height: 20,
    },
    footer: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        padding: 16,
        paddingBottom: 32,
        backgroundColor: `${COLORS.backgroundDark}F2`,
        borderTopWidth: 1,
        borderTopColor: COLORS.white5,
    },
    saveButton: {
        backgroundColor: COLORS.primary,
        borderRadius: 12,
        height: 56,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 15,
        elevation: 8,
    },
    saveButtonText: {
        fontSize: 18,
        fontWeight: '700',
        color: '#000',
    },
});

export default EditProfileScreen;
