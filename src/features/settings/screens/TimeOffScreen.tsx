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
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '../../../hooks/useTheme';
import {
    ArrowLeft,
    AlertTriangle,
    ChevronRight,
    ChevronLeft,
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

// Mock calendar data
const CALENDAR_DAYS = [
    { day: 29, isPrevMonth: true },
    { day: 30, isPrevMonth: true },
    { day: 1, isCurrentMonth: true },
    { day: 2, isCurrentMonth: true },
    { day: 3, isCurrentMonth: true },
    { day: 4, isCurrentMonth: true },
    { day: 5, isCurrentMonth: true, isSelected: true, isRangeStart: true },
    { day: 6, isCurrentMonth: true, isInRange: true },
    { day: 7, isCurrentMonth: true },
    { day: 8, isCurrentMonth: true },
    { day: 9, isCurrentMonth: true },
    { day: 10, isCurrentMonth: true },
    { day: 11, isCurrentMonth: true },
];

const REASON_OPTIONS = [
    { value: '', label: 'Select a reason...' },
    { value: 'staff_shortage', label: 'Staff Shortage' },
    { value: 'renovation', label: 'Renovation' },
    { value: 'public_holiday', label: 'Public Holiday' },
    { value: 'emergency', label: 'Emergency' },
    { value: 'other', label: 'Other' },
];

export const TimeOffScreen: React.FC = () => {
    const navigation = useNavigation();
    const { colors, isDarkMode } = useTheme();
    const [closeIndefinitely, setCloseIndefinitely] = useState(false);
    const [selectedReason, setSelectedReason] = useState('');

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
                <Text style={styles.title}>Schedule Time-Off</Text>
                <View style={styles.headerSpacer} />
            </View>

            <ScrollView
                style={styles.content}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.contentContainer}
            >
                {/* Warning Banner */}
                <View style={styles.warningBanner}>
                    <AlertTriangle size={20} color={COLORS.amber} />
                    <View style={styles.warningContent}>
                        <Text style={styles.warningTitle}>Visibility Impact</Text>
                        <Text style={styles.warningText}>
                            Your restaurant will not appear in search results during this
                            period. Active orders must still be fulfilled.
                        </Text>
                    </View>
                </View>

                {/* Duration Section */}
                <View style={styles.section}>
                    <Text style={styles.sectionLabel}>Duration</Text>

                    <View style={styles.durationCard}>
                        {/* Close Indefinitely Toggle */}
                        <View style={styles.toggleRow}>
                            <View>
                                <Text style={styles.toggleLabel}>Close Indefinitely</Text>
                                <Text style={styles.toggleSublabel}>No set reopening date</Text>
                            </View>
                            <Switch
                                value={closeIndefinitely}
                                onValueChange={setCloseIndefinitely}
                                trackColor={{ false: '#333', true: COLORS.primary }}
                                thumbColor="#fff"
                            />
                        </View>

                        <View style={styles.divider} />

                        {/* Start Date */}
                        <TouchableOpacity style={styles.dateRow} activeOpacity={0.8}>
                            <Text style={styles.dateLabel}>Start Date</Text>
                            <View style={styles.dateValue}>
                                <Text style={styles.dateText}>Today, 4:00 PM</Text>
                                <ChevronRight size={16} color={COLORS.textMuted} />
                            </View>
                        </TouchableOpacity>

                        <View style={styles.divider} />

                        {/* End Date */}
                        <TouchableOpacity style={styles.dateRow} activeOpacity={0.8}>
                            <Text style={styles.dateLabel}>End Date</Text>
                            <View style={styles.dateValue}>
                                <Text style={styles.dateTextPlaceholder}>
                                    Select Date
                                </Text>
                                <ChevronRight size={16} color={COLORS.textMuted} />
                            </View>
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Calendar Preview */}
                <View style={styles.calendarCard}>
                    <View style={styles.calendarHeader}>
                        <TouchableOpacity style={styles.calendarNavBtn}>
                            <ChevronLeft size={20} color={COLORS.textPrimary} />
                        </TouchableOpacity>
                        <Text style={styles.calendarMonth}>October 2023</Text>
                        <TouchableOpacity style={styles.calendarNavBtn}>
                            <ChevronRight size={20} color={COLORS.textPrimary} />
                        </TouchableOpacity>
                    </View>

                    {/* Weekday Headers */}
                    <View style={styles.weekdayRow}>
                        {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, index) => (
                            <Text key={index} style={styles.weekdayText}>
                                {day}
                            </Text>
                        ))}
                    </View>

                    {/* Calendar Grid */}
                    <View style={styles.calendarGrid}>
                        {CALENDAR_DAYS.map((item, index) => (
                            <View key={index} style={styles.calendarDayContainer}>
                                <View
                                    style={[
                                        styles.calendarDay,
                                        item.isSelected && styles.calendarDaySelected,
                                        item.isInRange && styles.calendarDayInRange,
                                    ]}
                                >
                                    <Text
                                        style={[
                                            styles.calendarDayText,
                                            item.isPrevMonth &&
                                                styles.calendarDayTextPrev,
                                            item.isSelected &&
                                                styles.calendarDayTextSelected,
                                            item.isInRange &&
                                                styles.calendarDayTextInRange,
                                        ]}
                                    >
                                        {item.day}
                                    </Text>
                                </View>
                            </View>
                        ))}
                    </View>
                </View>

                {/* Reason Section */}
                <View style={styles.section}>
                    <Text style={styles.sectionLabel}>Details</Text>

                    <View style={styles.reasonContainer}>
                        <TouchableOpacity style={styles.reasonSelector}>
                            <Text
                                style={[
                                    styles.reasonText,
                                    !selectedReason && styles.reasonTextPlaceholder,
                                ]}
                            >
                                {selectedReason
                                    ? REASON_OPTIONS.find(
                                          (r) => r.value === selectedReason
                                      )?.label
                                    : 'Select a reason...'}
                            </Text>
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Bottom Spacer */}
                <View style={styles.bottomSpacer} />
            </ScrollView>

            {/* Footer */}
            <View style={styles.footer}>
                <TouchableOpacity style={styles.scheduleBtn} activeOpacity={0.8}>
                    <Text style={styles.scheduleBtnText}>Schedule Closure</Text>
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
        paddingBottom: 16,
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
    title: {
        fontSize: 18,
        fontWeight: '600',
        color: COLORS.textPrimary,
    },
    headerSpacer: {
        width: 40,
    },
    content: {
        flex: 1,
    },
    contentContainer: {
        padding: 16,
        gap: 24,
    },
    warningBanner: {
        flexDirection: 'row',
        gap: 12,
        backgroundColor: `${COLORS.amber}10`,
        borderRadius: 12,
        padding: 16,
        borderWidth: 1,
        borderColor: `${COLORS.amber}30`,
    },
    warningContent: {
        flex: 1,
    },
    warningTitle: {
        fontSize: 14,
        fontWeight: '600',
        color: COLORS.amber,
        marginBottom: 4,
    },
    warningText: {
        fontSize: 14,
        color: `${COLORS.textPrimary}CC`,
        lineHeight: 20,
    },
    section: {
        gap: 12,
    },
    sectionLabel: {
        fontSize: 12,
        fontWeight: '500',
        color: COLORS.textSecondary,
        textTransform: 'uppercase',
        letterSpacing: 1,
        paddingLeft: 4,
    },
    durationCard: {
        backgroundColor: COLORS.surfaceDark,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: COLORS.borderDark,
        overflow: 'hidden',
    },
    toggleRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 16,
    },
    toggleLabel: {
        fontSize: 16,
        fontWeight: '500',
        color: COLORS.textPrimary,
    },
    toggleSublabel: {
        fontSize: 14,
        color: COLORS.textSecondary,
        marginTop: 2,
    },
    divider: {
        height: 1,
        backgroundColor: COLORS.borderDark,
    },
    dateRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 16,
    },
    dateLabel: {
        fontSize: 16,
        color: COLORS.textPrimary,
    },
    dateValue: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    dateText: {
        fontSize: 16,
        fontWeight: '500',
        color: COLORS.primary,
    },
    dateTextPlaceholder: {
        fontSize: 16,
        fontWeight: '500',
        color: COLORS.textSecondary,
    },
    calendarCard: {
        backgroundColor: COLORS.surfaceDark,
        borderRadius: 16,
        padding: 16,
        borderWidth: 1,
        borderColor: COLORS.borderDark,
    },
    calendarHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },
    calendarNavBtn: {
        padding: 4,
        borderRadius: 20,
    },
    calendarMonth: {
        fontSize: 16,
        fontWeight: '600',
        color: COLORS.textPrimary,
    },
    weekdayRow: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        marginBottom: 8,
    },
    weekdayText: {
        fontSize: 12,
        fontWeight: '500',
        color: COLORS.textMuted,
        width: 36,
        textAlign: 'center',
    },
    calendarGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-around',
    },
    calendarDayContainer: {
        width: 36,
        height: 36,
        justifyContent: 'center',
        alignItems: 'center',
        marginVertical: 4,
    },
    calendarDay: {
        width: 32,
        height: 32,
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
    },
    calendarDaySelected: {
        backgroundColor: COLORS.primary,
    },
    calendarDayInRange: {
        backgroundColor: COLORS.white10,
    },
    calendarDayText: {
        fontSize: 14,
        color: COLORS.textPrimary,
    },
    calendarDayTextPrev: {
        color: COLORS.textMuted,
    },
    calendarDayTextSelected: {
        color: COLORS.backgroundDark,
        fontWeight: '700',
    },
    calendarDayTextInRange: {
        color: COLORS.textPrimary,
    },
    reasonContainer: {
        position: 'relative',
    },
    reasonSelector: {
        backgroundColor: COLORS.surfaceDark,
        borderRadius: 16,
        padding: 16,
        borderWidth: 1,
        borderColor: COLORS.borderDark,
    },
    reasonText: {
        fontSize: 16,
        color: COLORS.textPrimary,
    },
    reasonTextPlaceholder: {
        color: COLORS.textSecondary,
    },
    bottomSpacer: {
        height: 100,
    },
    footer: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: `${COLORS.backgroundDark}F2`,
        borderTopWidth: 1,
        borderTopColor: COLORS.borderDark,
        padding: 16,
        paddingBottom: 32,
    },
    scheduleBtn: {
        backgroundColor: COLORS.primary,
        borderRadius: 16,
        paddingVertical: 16,
        alignItems: 'center',
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.2,
        shadowRadius: 15,
        elevation: 8,
    },
    scheduleBtnText: {
        fontSize: 16,
        fontWeight: '700',
        color: COLORS.backgroundDark,
    },
});

export default TimeOffScreen;
