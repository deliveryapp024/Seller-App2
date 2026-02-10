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
    Switch,
    Modal,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { OnboardingStackParamList } from '../../../navigation/OnboardingNavigator';
import { useTheme } from '../../../hooks/useTheme';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ChevronLeft, Plus, Image as ImageIcon, X, ChevronDown } from 'lucide-react-native';
import { launchImageLibrary } from 'react-native-image-picker';

type Props = NativeStackScreenProps<OnboardingStackParamList, 'AddMenuItem'>;

interface MenuItem {
    name: string;
    price: string;
    category: string;
    isVeg: boolean;
    imageUri?: string;
}

export const AddMenuItemScreen: React.FC<Props> = ({ navigation, route }) => {
    const { colors, isDarkMode } = useTheme();
    // Provide default empty object structure if route.params is undefined
    const outletData = route.params?.outletData || { categories: [] };
    const categories = outletData.categories || [];

    const [items, setItems] = useState<MenuItem[]>([]);
    const [modalVisible, setModalVisible] = useState(false);

    // Form State
    const [newItem, setNewItem] = useState<MenuItem>({
        name: '',
        price: '',
        category: categories[0] || '',
        isVeg: true,
    });

    const handleAddItem = () => {
        if (!newItem.name || !newItem.price) {
            Alert.alert('Missing Details', 'Please enter item name and price.');
            return;
        }
        if (!newItem.category) {
            Alert.alert('No Category', 'Please select a category.');
            return;
        }

        setItems([...items, newItem]);
        setNewItem({
            name: '',
            price: '',
            category: newItem.category, // Keep last used category
            isVeg: true,
        });
        setModalVisible(false);
    };

    const pickImage = async () => {
        const result = await launchImageLibrary({
            mediaType: 'photo',
            selectionLimit: 1,
        });

        if (result.assets && result.assets.length > 0) {
            setNewItem({ ...newItem, imageUri: result.assets[0].uri });
        }
    };

    const handleNext = () => {
        // Ideally we want at least one item, but can allow 0 for quick onboarding
        const combinedData = {
            ...outletData,
            menuItems: items,
        };
        navigation.navigate('Success', { outletData: combinedData }); // Pass final data to success or minimal
    };

    // Simple Category Picker Modal could be added, but for now using a simple scroll view in the modal
    // or a dropdown if we had a component. I'll use a row of chips for category selection in the modal.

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
                        <View style={[styles.progressFill, { backgroundColor: colors.primary, width: '100%' }]} />
                    </View>
                    <Text style={[styles.stepText, { color: colors.textMuted }]}>Step 5 of 5</Text>
                </View>
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                <Text style={[styles.title, { color: colors.text }]}>Add Your First Menu Items</Text>
                <Text style={[styles.subtitle, { color: colors.textMuted }]}>
                    Add a few popular items to get started. You can add more later.
                </Text>

                <TouchableOpacity
                    style={[
                        styles.addCard,
                        {
                            backgroundColor: isDarkMode ? 'rgba(255,255,255,0.05)' : '#F5F5F5',
                            borderColor: colors.primary,
                        },
                    ]}
                    onPress={() => setModalVisible(true)}>
                    <View style={[styles.addIconCircle, { backgroundColor: 'rgba(6, 224, 224, 0.1)' }]}>
                        <Plus size={32} color={colors.primary} />
                    </View>
                    <Text style={[styles.addCardText, { color: colors.primary }]}>Add New Item</Text>
                </TouchableOpacity>

                <Text style={[styles.listHeader, { color: colors.text }]}>
                    Menu Preview ({items.length})
                </Text>

                <View style={styles.listContainer}>
                    {items.map((item, index) => (
                        <View
                            key={index}
                            style={[
                                styles.itemCard,
                                {
                                    backgroundColor: isDarkMode ? 'rgba(255,255,255,0.02)' : '#FAFAFA',
                                    borderColor: isDarkMode ? 'rgba(255,255,255,0.05)' : '#F0F0F0',
                                },
                            ]}>
                            <View style={styles.itemImageContainer}>
                                {item.imageUri ? (
                                    <Image source={{ uri: item.imageUri }} style={styles.itemImage} resizeMode="cover" />
                                ) : (
                                    <View style={[styles.itemImagePlaceholder, { backgroundColor: isDarkMode ? '#333' : '#EEE' }]}>
                                        <ImageIcon size={20} color={colors.textMuted} />
                                    </View>
                                )}
                            </View>
                            <View style={styles.itemInfo}>
                                <View style={styles.itemHeader}>
                                    <View style={[styles.vegIcon, { borderColor: item.isVeg ? '#4ade80' : '#ef4444' }]}>
                                        <View style={[styles.vegDot, { backgroundColor: item.isVeg ? '#4ade80' : '#ef4444' }]} />
                                    </View>
                                    <Text style={[styles.itemName, { color: colors.text }]}>{item.name}</Text>
                                </View>
                                <Text style={[styles.itemCategory, { color: colors.textMuted }]}>{item.category}</Text>
                                <Text style={[styles.itemPrice, { color: colors.text }]}>₹{item.price}</Text>
                            </View>
                        </View>
                    ))}
                    {items.length === 0 && (
                        <View style={styles.emptyState}>
                            <Text style={{ color: colors.textMuted }}>No items added yet.</Text>
                        </View>
                    )}
                </View>
            </ScrollView>

            {/* Add Item Modal */}
            <Modal
                visible={modalVisible}
                animationType="slide"
                transparent={true}
                onRequestClose={() => setModalVisible(false)}
            >
                <View style={styles.modalOverlay}>
                    <View style={[styles.modalContent, { backgroundColor: isDarkMode ? '#1A2F2F' : '#FFF' }]}>
                        <View style={styles.modalHeader}>
                            <Text style={[styles.modalTitle, { color: colors.text }]}>New Item</Text>
                            <TouchableOpacity onPress={() => setModalVisible(false)}>
                                <X size={24} color={colors.text} />
                            </TouchableOpacity>
                        </View>

                        <ScrollView showsVerticalScrollIndicator={false}>
                            <TouchableOpacity onPress={pickImage} style={styles.imagePicker}>
                                {newItem.imageUri ? (
                                    <Image source={{ uri: newItem.imageUri }} style={styles.pickedImage} />
                                ) : (
                                    <View style={[styles.imagePlaceholder, { borderColor: isDarkMode ? 'rgba(255,255,255,0.2)' : '#DDD' }]}>
                                        <ImageIcon size={32} color={colors.textMuted} />
                                        <Text style={{ color: colors.textMuted, marginTop: 8 }}>Add Photo</Text>
                                    </View>
                                )}
                            </TouchableOpacity>

                            <Text style={[styles.label, { color: colors.text }]}>Item Name</Text>
                            <TextInput
                                style={[styles.input, {
                                    backgroundColor: isDarkMode ? 'rgba(0,0,0,0.2)' : '#F5F5F5',
                                    color: colors.text
                                }]}
                                placeholder="e.g. Paneer Butter Masala"
                                placeholderTextColor={colors.textMuted}
                                value={newItem.name}
                                onChangeText={t => setNewItem({ ...newItem, name: t })}
                            />

                            <Text style={[styles.label, { color: colors.text }]}>Price (₹)</Text>
                            <TextInput
                                style={[styles.input, {
                                    backgroundColor: isDarkMode ? 'rgba(0,0,0,0.2)' : '#F5F5F5',
                                    color: colors.text
                                }]}
                                placeholder="0.00"
                                placeholderTextColor={colors.textMuted}
                                keyboardType="numeric"
                                value={newItem.price}
                                onChangeText={t => setNewItem({ ...newItem, price: t })}
                            />

                            <View style={styles.row}>
                                <Text style={[styles.label, { color: colors.text }]}>Category</Text>
                                <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.catScroll}>
                                    {categories.map((cat: string, idx: number) => (
                                        <TouchableOpacity
                                            key={idx}
                                            style={[
                                                styles.catChip,
                                                {
                                                    backgroundColor: newItem.category === cat ? colors.primary : (isDarkMode ? 'rgba(255,255,255,0.05)' : '#F0F0F0'),
                                                }
                                            ]}
                                            onPress={() => setNewItem({ ...newItem, category: cat })}
                                        >
                                            <Text style={{
                                                color: newItem.category === cat ? '#000' : colors.text,
                                                fontSize: 12,
                                                fontFamily: 'Inter-Medium'
                                            }}>{cat}</Text>
                                        </TouchableOpacity>
                                    ))}
                                </ScrollView>
                            </View>

                            <View style={[styles.row, { justifyContent: 'space-between', alignItems: 'center', marginTop: 16 }]}>
                                <Text style={[styles.label, { color: colors.text, marginBottom: 0 }]}>Is Vegetarian?</Text>
                                <Switch
                                    value={newItem.isVeg}
                                    onValueChange={v => setNewItem({ ...newItem, isVeg: v })}
                                    trackColor={{ false: '#767577', true: '#4ade80' }}
                                    thumbColor={'#f4f3f4'}
                                />
                            </View>

                            <TouchableOpacity
                                style={[styles.saveButton, { backgroundColor: colors.primary }]}
                                onPress={handleAddItem}
                            >
                                <Text style={styles.saveButtonText}>Add Item</Text>
                            </TouchableOpacity>
                        </ScrollView>
                    </View>
                </View>
            </Modal>

            <View style={[styles.footer, {
                backgroundColor: isDarkMode ? '#0D1F1F' : '#FFFFFF',
                borderColor: isDarkMode ? 'rgba(255,255,255,0.1)' : '#E5E5E5'
            }]}>
                <TouchableOpacity
                    style={[styles.nextButton, { backgroundColor: colors.primary }]}
                    onPress={handleNext}>
                    <Text style={styles.nextButtonText}>Complete Setup</Text>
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
    addCard: {
        borderWidth: 1,
        borderStyle: 'dashed',
        borderRadius: 16,
        height: 120,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 24,
    },
    addIconCircle: {
        width: 50,
        height: 50,
        borderRadius: 25,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 12,
    },
    addCardText: {
        fontSize: 16,
        fontFamily: 'Outfit-SemiBold',
    },
    listHeader: {
        fontSize: 18,
        fontFamily: 'Outfit-SemiBold',
        marginBottom: 16,
    },
    listContainer: {
        gap: 16,
    },
    itemCard: {
        flexDirection: 'row',
        padding: 12,
        borderRadius: 12,
        borderWidth: 1,
    },
    itemImageContainer: {
        width: 60,
        height: 60,
        borderRadius: 8,
        overflow: 'hidden',
        marginRight: 12,
    },
    itemImage: {
        width: '100%',
        height: '100%',
    },
    itemImagePlaceholder: {
        width: '100%',
        height: '100%',
        justifyContent: 'center',
        alignItems: 'center',
    },
    itemInfo: {
        flex: 1,
        justifyContent: 'center',
    },
    itemHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 4,
    },
    vegIcon: {
        width: 14,
        height: 14,
        borderWidth: 1,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 6,
        padding: 2,
    },
    vegDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
    },
    itemName: {
        fontSize: 16,
        fontFamily: 'Inter-SemiBold',
    },
    itemCategory: {
        fontSize: 12,
        fontFamily: 'Inter-Medium',
        marginBottom: 4,
    },
    itemPrice: {
        fontSize: 14,
        fontFamily: 'Inter-Bold',
    },
    emptyState: {
        padding: 20,
        alignItems: 'center',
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
    },
    nextButtonText: {
        color: '#000000',
        fontSize: 16,
        fontFamily: 'Outfit-Bold',
    },
    // Modal Styles
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'flex-end',
    },
    modalContent: {
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        padding: 20,
        maxHeight: '80%',
        minHeight: 500,
    },
    modalHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
    modalTitle: {
        fontSize: 20,
        fontFamily: 'Outfit-Bold',
    },
    imagePicker: {
        alignSelf: 'center',
        marginBottom: 20,
    },
    pickedImage: {
        width: 120,
        height: 120,
        borderRadius: 12,
    },
    imagePlaceholder: {
        width: 120,
        height: 120,
        borderRadius: 12,
        borderWidth: 1,
        borderStyle: 'dashed',
        justifyContent: 'center',
        alignItems: 'center',
    },
    label: {
        fontSize: 14,
        fontFamily: 'Inter-Medium',
        marginBottom: 8,
        marginTop: 8,
    },
    input: {
        borderRadius: 12,
        paddingHorizontal: 16,
        paddingVertical: 12,
        fontSize: 16,
        fontFamily: 'Inter-Regular',
        marginBottom: 16,
    },
    row: {
        marginBottom: 16,
    },
    catScroll: {
        flexDirection: 'row',
        marginTop: 8,
    },
    catChip: {
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 20,
        marginRight: 8,
    },
    saveButton: {
        height: 50,
        borderRadius: 25,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 24,
        marginBottom: 20,
    },
    saveButtonText: {
        color: '#000',
        fontSize: 16,
        fontFamily: 'Outfit-Bold',
    },
});
