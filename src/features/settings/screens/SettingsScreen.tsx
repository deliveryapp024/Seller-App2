import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    Switch,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../../../hooks/useTheme';
import {
    ArrowLeft,
    Store,
    ChevronDown,
    Calendar,
    Power,
    Edit2,
    Plus,
    X,
    AlertCircle,
} from 'lucide-react-native';

// Design tokens
const COLORS = {
    primary: '#00f2ff',
    backgroundDark: '#000000',
    surfaceDark: '#121212',
    surfaceLight: '#1A1A1A',
    borderDark: '#2A2A2A',
    gray400: '#9ca3af',
    gray500: '#6b7280',
    red400: '#f87171',
    red500: '#ef4444',
    white5: 'rgba(255,255,255,0.05)',
    white10: 'rgba(255,255,255,0.1)',
};

// Mock schedule data
const MOCK_SCHEDULE = [
    { day: 'Monday', hours: '10:00 AM - 11:00 PM', isWeekend: false },
    { day: 'Tuesday', hours: '10:00 AM - 11:00 PM', isWeekend: false },
    { day: 'Wednesday', hours: '10:00 AM - 11:00 PM', isWeekend: false },
    { day: 'Thursday', hours: '10:00 AM - 11:00 PM', isWeekend: false },
    { day: 'Friday', hours: '10:00 AM - 01:00 AM', isWeekend: true },
    { day: 'Saturday', hours: '10:00 AM - 01:00 AM', isWeekend: true },
    { day: 'Sunday', hours: '10:00 AM - 11:00 PM', isWeekend: false },
];

const MOCK_CLOSURES = [
    { id: '1', title: 'Staff Training', date: 'Next Monday, Oct 24' },
];

export const SettingsScreen: React.FC = () => {
    const { colors, isDarkMode } = useTheme();
    const [isOpen, setIsOpen] = useState(true);
    const [selectedOutlet, setSelectedOutlet] = useState('Downtown Branch');

    const bgColor = COLORS.backgroundDark;
    const cardColor = COLORS.surfaceDark;

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: bgColor }]}>
            {/* Header */}
            <View style={[styles.header, { borderBottomColor: COLORS.borderDark }]}>
                <TouchableOpacity style={styles.backBtn}>
                    <ArrowLeft size={24} color="#fff" />
                </TouchableOpacity>
                <Text style={styles.title}>Outlet Settings</Text>
                <TouchableOpacity style={styles.saveBtn}>
                    <Text style={styles.saveBtnText}>Save</Text>
                </TouchableOpacity>
            </View>

            <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
                {/* Outlet Selector */}
                <View style={styles.section}>
                    <Text style={styles.sectionLabel}>Selected Location</Text>
                    <TouchableOpacity style={[styles.selector, { backgroundColor: cardColor, borderColor: COLORS.borderDark }]}>
                        <View style={styles.selectorLeft}>
                            <Store size={20} color={COLORS.primary} />
                            <Text style={styles.selectorText}>{selectedOutlet}</Text>
                        </View>
                        <ChevronDown size={20} color={COLORS.gray400} />
                    </TouchableOpacity>
                </View>

                {/* Operating Status Card */}
                <View style={[styles.statusCard, { backgroundColor: cardColor, borderColor: COLORS.borderDark }]}>
                    <View style={styles.statusBgIcon}>
                        <Power size={48} color="rgba(255,255,255,0.05)" />
                    </View>
                    <View style={styles.statusContent}>
                        <View style={styles.statusLeft}>
                            <Text style={styles.statusTitle}>Operating Status</Text>
                            <View style={styles.statusIndicator}>
                                <View style={styles.statusDotOuter}>
                                    <View style={[styles.statusDot, { backgroundColor: isOpen ? COLORS.primary : COLORS.gray500 }]} />
                                </View>
                                <Text style={[styles.statusText, { color: isOpen ? COLORS.primary : COLORS.gray500 }]}>
                                    {isOpen ? 'Currently Open' : 'Currently Closed'}
                                </Text>
                            </View>
                            <Text style={styles.statusSubtext}>
                                {isOpen ? 'Accepting new orders' : 'Not accepting orders'}
                            </Text>
                        </View>
                        <Switch
                            value={isOpen}
                            onValueChange={setIsOpen}
                            trackColor={{ false: '#333', true: COLORS.primary }}
                            thumbColor="#fff"
                            style={styles.statusToggle}
                        />
                    </View>
                </View>

                {/* Regular Timings */}
                <View style={styles.section}>
                    <View style={styles.sectionHeader}>
                        <Text style={styles.sectionTitle}>Regular Timings</Text>
                        <TouchableOpacity style={styles.editBtn}>
                            <Edit2 size={14} color={COLORS.primary} />
                            <Text style={styles.editBtnText}>Edit</Text>
                        </TouchableOpacity>
                    </View>

                    <View style={[styles.scheduleCard, { backgroundColor: cardColor, borderColor: COLORS.borderDark }]}>
                        {MOCK_SCHEDULE.map((item, index) => (
                            <TouchableOpacity
                                key={item.day}
                                style={[
                                    styles.scheduleRow,
                                    index !== MOCK_SCHEDULE.length - 1 && styles.scheduleRowBorder,
                                    item.isWeekend && styles.scheduleRowHighlight,
                                ]}
                            >
                                <View style={styles.scheduleLeft}>
                                    <Calendar
                                        size={14}
                                        color={item.isWeekend ? COLORS.primary : COLORS.gray500}
                                    />
                                    <Text style={[
                                        styles.scheduleDay,
                                        item.isWeekend && { color: COLORS.primary }
                                    ]}>
                                        {item.day}
                                    </Text>
                                </View>
                                <Text style={[
                                    styles.scheduleHours,
                                    item.isWeekend && { fontWeight: '700' }
                                ]}>
                                    {item.hours}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                </View>

                {/* Holiday / Time-Off */}
                <View style={[styles.section, { paddingBottom: 40 }]}>
                    <View style={styles.sectionHeader}>
                        <Text style={styles.sectionTitle}>Holiday / Time-Off</Text>
                        <TouchableOpacity style={styles.addBtn}>
                            <Plus size={16} color={COLORS.primary} />
                        </TouchableOpacity>
                    </View>

                    <View style={[styles.holidayCard, { backgroundColor: cardColor, borderColor: COLORS.borderDark }]}>
                        {/* Existing Closures */}
                        {MOCK_CLOSURES.map((closure) => (
                            <View key={closure.id} style={styles.closureItem}>
                                <View style={styles.closureLeft}>
                                    <View style={styles.closureIcon}>
                                        <AlertCircle size={20} color={COLORS.red400} />
                                    </View>
                                    <View>
                                        <Text style={styles.closureTitle}>{closure.title}</Text>
                                        <Text style={styles.closureDate}>{closure.date}</Text>
                                    </View>
                                </View>
                                <TouchableOpacity>
                                    <X size={20} color={COLORS.gray500} />
                                </TouchableOpacity>
                            </View>
                        ))}

                        {/* Add Button */}
                        <TouchableOpacity style={styles.addClosureBtn}>
                            <Plus size={16} color={COLORS.gray400} />
                            <Text style={styles.addClosureBtnText}>Add closure date</Text>
                        </TouchableOpacity>
                    </View>

                    <Text style={styles.footerNote}>
                        Changes to operating status are updated instantly across all customer apps.
                    </Text>
                </View>
            </ScrollView>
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
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        paddingTop: 48,
        paddingBottom: 16,
        borderBottomWidth: 1,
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
        color: '#fff',
    },
    saveBtn: {
        paddingHorizontal: 8,
        paddingVertical: 8,
    },
    saveBtnText: {
        fontSize: 16,
        fontWeight: '600',
        color: COLORS.primary,
    },
    content: {
        flex: 1,
        padding: 16,
    },
    section: {
        marginBottom: 24,
    },
    sectionLabel: {
        fontSize: 14,
        fontWeight: '500',
        color: COLORS.gray400,
        marginBottom: 8,
        paddingLeft: 4,
    },
    selector: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: 56,
        borderRadius: 16,
        paddingHorizontal: 16,
        borderWidth: 1,
    },
    selectorLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    selectorText: {
        fontSize: 16,
        color: '#fff',
    },
    statusCard: {
        borderRadius: 24,
        padding: 20,
        borderWidth: 1,
        marginBottom: 24,
        position: 'relative',
        overflow: 'hidden',
    },
    statusBgIcon: {
        position: 'absolute',
        top: 16,
        right: 16,
    },
    statusContent: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    statusLeft: {
        flex: 1,
    },
    statusTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#fff',
    },
    statusIndicator: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        marginTop: 8,
    },
    statusDotOuter: {
        position: 'relative',
    },
    statusDot: {
        width: 10,
        height: 10,
        borderRadius: 5,
    },
    statusText: {
        fontSize: 14,
        fontWeight: '500',
    },
    statusSubtext: {
        fontSize: 12,
        color: COLORS.gray500,
        marginTop: 4,
    },
    statusToggle: {
        transform: [{ scaleX: 1.2 }, { scaleY: 1.2 }],
    },
    sectionHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 12,
        paddingHorizontal: 4,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#fff',
    },
    editBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
        padding: 4,
    },
    editBtnText: {
        fontSize: 14,
        fontWeight: '600',
        color: COLORS.primary,
    },
    scheduleCard: {
        borderRadius: 24,
        borderWidth: 1,
        overflow: 'hidden',
    },
    scheduleRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        paddingVertical: 16,
    },
    scheduleRowBorder: {
        borderBottomWidth: 1,
        borderBottomColor: COLORS.borderDark,
    },
    scheduleRowHighlight: {
        backgroundColor: 'rgba(26, 26, 26, 0.5)',
    },
    scheduleLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    scheduleDay: {
        fontSize: 14,
        fontWeight: '500',
        color: COLORS.gray400,
    },
    scheduleHours: {
        fontSize: 14,
        fontWeight: '500',
        color: '#fff',
        fontVariant: ['tabular-nums'],
    },
    addBtn: {
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: COLORS.borderDark,
        justifyContent: 'center',
        alignItems: 'center',
    },
    holidayCard: {
        borderRadius: 24,
        padding: 20,
        borderWidth: 1,
    },
    closureItem: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        justifyContent: 'space-between',
        marginBottom: 16,
        paddingBottom: 16,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.borderDark,
    },
    closureLeft: {
        flexDirection: 'row',
        gap: 12,
    },
    closureIcon: {
        width: 40,
        height: 40,
        borderRadius: 12,
        backgroundColor: 'rgba(239, 68, 68, 0.1)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    closureTitle: {
        fontSize: 16,
        fontWeight: '500',
        color: '#fff',
    },
    closureDate: {
        fontSize: 14,
        color: COLORS.gray400,
        marginTop: 2,
    },
    addClosureBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        paddingVertical: 12,
        borderRadius: 16,
        borderWidth: 1,
        borderStyle: 'dashed',
        borderColor: COLORS.borderDark,
    },
    addClosureBtnText: {
        fontSize: 14,
        fontWeight: '500',
        color: COLORS.gray400,
    },
    footerNote: {
        fontSize: 12,
        color: COLORS.gray500,
        textAlign: 'center',
        marginTop: 24,
    },
});

export default SettingsScreen;
