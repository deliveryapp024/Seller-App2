import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    ScrollView,
    TextInput,
    LayoutAnimation,
    Platform,
    UIManager,
    Alert,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { OnboardingStackParamList } from '../../../navigation/OnboardingNavigator';
import { useTheme } from '../../../hooks/useTheme';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ChevronLeft, Plus, Trash2, Check } from 'lucide-react-native';

if (
    Platform.OS === 'android' &&
    UIManager.setLayoutAnimationEnabledExperimental
) {
    UIManager.setLayoutAnimationEnabledExperimental(true);
}

type Props = NativeStackScreenProps<OnboardingStackParamList, 'CreateCategory'>;

export const CreateCategoryScreen: React.FC<Props> = ({ navigation, route }) => {
    const { colors, isDarkMode } = useTheme();
    // Ensure we safely destructure, defaulting to an empty object if route.params is undefined
    const outletData = route.params?.outletData || {};

    const [categories, setCategories] = useState<string[]>([]);
    const [newCategory, setNewCategory] = useState('');

    const handleAddCategory = () => {
        if (!newCategory.trim()) return;

        if (categories.includes(newCategory.trim())) {
            Alert.alert('Duplicate', 'This category already exists.');
            return;
        }

        LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
        setCategories([...categories, newCategory.trim()]);
        setNewCategory('');
    };

    const handleRemoveCategory = (index: number) => {
        LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
        const newCats = [...categories];
        newCats.splice(index, 1);
        setCategories(newCats);
    };

    const handleNext = () => {
        if (categories.length === 0) {
            Alert.alert('Empty Menu', 'Please add at least one category (e.g., Starters, Main Course).');
            return;
        }
        const combinedData = {
            ...outletData,
            categories,
        };
        navigation.navigate('AddMenuItem', { outletData: combinedData });
    };

    const suggestions = ['Starters', 'Main Course', 'Beverages', 'Desserts', 'Breads'];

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
                        <View style={[styles.progressFill, { backgroundColor: colors.primary, width: '80%' }]} />
                    </View>
                    <Text style={[styles.stepText, { color: colors.textMuted }]}>Step 4 of 5</Text>
                </View>
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                <Text style={[styles.title, { color: colors.text }]}> create Your Menu Categories</Text>
                <Text style={[styles.subtitle, { color: colors.textMuted }]}>
                    Group your items into categories like Starters, Mains, etc.
                </Text>

                <View style={styles.inputContainer}>
                    <TextInput
                        style={[
                            styles.input,
                            {
                                backgroundColor: isDarkMode ? 'rgba(255,255,255,0.05)' : '#F5F5F5',
                                borderColor: isDarkMode ? 'rgba(255,255,255,0.1)' : '#E5E5E5',
                                color: colors.text,
                            },
                        ]}
                        placeholder="Enter category Name (e.g. Pizza)"
                        placeholderTextColor={colors.textMuted}
                        value={newCategory}
                        onChangeText={setNewCategory}
                        onSubmitEditing={handleAddCategory}
                    />
                    <TouchableOpacity
                        style={[styles.addButton, { backgroundColor: colors.primary }]}
                        onPress={handleAddCategory}>
                        <Plus size={24} color="#000" />
                    </TouchableOpacity>
                </View>

                {/* Suggestions Chips */}
                <View style={styles.suggestionsContainer}>
                    <Text style={[styles.sectionLabel, { color: colors.textMuted }]}>Suggestions:</Text>
                    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipsScroll}>
                        {suggestions.map((sug, idx) => (
                            <TouchableOpacity
                                key={idx}
                                style={[
                                    styles.chip,
                                    {
                                        backgroundColor: isDarkMode ? 'rgba(255,255,255,0.05)' : '#F0F0F0',
                                        borderColor: isDarkMode ? 'rgba(255,255,255,0.1)' : '#E0E0E0',
                                    },
                                ]}
                                onPress={() => setNewCategory(sug)}>
                                <Text style={[styles.chipText, { color: colors.text }]}>+ {sug}</Text>
                            </TouchableOpacity>
                        ))}
                    </ScrollView>
                </View>

                <Text style={[styles.listHeader, { color: colors.text }]}>
                    Added Categories ({categories.length})
                </Text>

                <View style={styles.listContainer}>
                    {categories.map((cat, index) => (
                        <View
                            key={index}
                            style={[
                                styles.listItem,
                                {
                                    backgroundColor: isDarkMode ? 'rgba(255,255,255,0.02)' : '#FAFAFA',
                                    borderColor: isDarkMode ? 'rgba(255,255,255,0.05)' : '#F0F0F0',
                                },
                            ]}>
                            <View style={styles.listItemLeft}>
                                <View style={[styles.numberBadge, { backgroundColor: 'rgba(6, 224, 224, 0.1)' }]}>
                                    <Text style={[styles.numberText, { color: colors.primary }]}>{index + 1}</Text>
                                </View>
                                <Text style={[styles.listItemText, { color: colors.text }]}>{cat}</Text>
                            </View>
                            <TouchableOpacity
                                onPress={() => handleRemoveCategory(index)}
                                style={styles.deleteButton}>
                                <Trash2 size={20} color={colors.error} />
                            </TouchableOpacity>
                        </View>
                    ))}

                    {categories.length === 0 && (
                        <View style={styles.emptyState}>
                            <Text style={{ color: colors.textMuted, textAlign: 'center' }}>
                                No categories added yet.
                            </Text>
                        </View>
                    )}
                </View>
            </ScrollView>

            <View style={[styles.footer, {
                backgroundColor: isDarkMode ? '#0D1F1F' : '#FFFFFF',
                borderColor: isDarkMode ? 'rgba(255,255,255,0.1)' : '#E5E5E5'
            }]}>
                <TouchableOpacity
                    style={[
                        styles.nextButton,
                        { backgroundColor: categories.length > 0 ? colors.primary : (isDarkMode ? '#333' : '#CCC') }
                    ]}
                    disabled={categories.length === 0}
                    onPress={handleNext}>
                    <Text style={[styles.nextButtonText, { color: categories.length > 0 ? '#000' : '#888' }]}>
                        Continue
                    </Text>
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
    inputContainer: {
        flexDirection: 'row',
        marginBottom: 16,
    },
    input: {
        flex: 1,
        borderWidth: 1,
        borderTopLeftRadius: 12,
        borderBottomLeftRadius: 12,
        paddingHorizontal: 16,
        paddingVertical: 12,
        fontSize: 16,
        fontFamily: 'Inter-Regular',
    },
    addButton: {
        width: 50,
        justifyContent: 'center',
        alignItems: 'center',
        borderTopRightRadius: 12,
        borderBottomRightRadius: 12,
    },
    suggestionsContainer: {
        marginBottom: 24,
    },
    sectionLabel: {
        fontSize: 12,
        fontFamily: 'Inter-Medium',
        marginBottom: 8,
    },
    chipsScroll: {
        flexDirection: 'row',
    },
    chip: {
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 16,
        borderWidth: 1,
        marginRight: 8,
    },
    chipText: {
        fontSize: 12,
        fontFamily: 'Inter-Medium',
    },
    listHeader: {
        fontSize: 16,
        fontFamily: 'Outfit-SemiBold',
        marginBottom: 12,
    },
    listContainer: {
        gap: 12,
    },
    listItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 12,
        borderRadius: 12,
        borderWidth: 1,
    },
    listItemLeft: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    numberBadge: {
        width: 24,
        height: 24,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    numberText: {
        fontSize: 12,
        fontFamily: 'Outfit-Bold',
    },
    listItemText: {
        fontSize: 16,
        fontFamily: 'Inter-Medium',
    },
    deleteButton: {
        padding: 8,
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
        fontSize: 16,
        fontFamily: 'Outfit-Bold',
    },
});
