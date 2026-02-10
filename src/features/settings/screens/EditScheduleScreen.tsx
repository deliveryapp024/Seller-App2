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
    Copy,
    Clock,
    X,
    PlusCircle,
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

// Types
interface TimeSlot {
    id: string;
    startTime: string;
    endTime: string;
    label: string;
}

interface DaySchedule {
    day: string;
    isOpen: boolean;
    slots: TimeSlot[];
}

// Mock data
const MOCK_SCHEDULE: DaySchedule[] = [
    {
        day: 'Monday',
        isOpen: true,
        slots: [
            { id: '1', startTime: '11:00 AM', endTime: '03:00 PM', label: 'Lunch' },
            { id: '2', startTime: '06:00 PM', endTime: '11:00 PM', label: 'Dinner' },
        ],
    },
    {
        day: 'Tuesday',
        isOpen: true,
        slots: [
            { id: '3', startTime: '11:00 AM', endTime: '11:00 PM', label: 'All Day' },
        ],
    },
    {
        day: 'Wednesday',
        isOpen: false,
        slots: [],
    },
    {
        day: 'Thursday',
        isOpen: false,
        slots: [],
    },
    {
        day: 'Friday',
        isOpen: true,
        slots: [
            { id: '4', startTime: '10:00 AM', endTime: '02:00 AM', label: 'Late Night' },
        ],
    },
];

export const EditScheduleScreen: React.FC = () => {
    const navigation = useNavigation();
    const { colors, isDarkMode } = useTheme();
    const [schedule, setSchedule] = useState<DaySchedule[]>(MOCK_SCHEDULE);

    const toggleDay = (dayIndex: number) => {
        const newSchedule = [...schedule];
        newSchedule[dayIndex].isOpen = !newSchedule[dayIndex].isOpen;
        setSchedule(newSchedule);
    };

    const copyToAllDays = () => {
        const mondaySchedule = schedule[0];
        const newSchedule = schedule.map((day) => ({
            ...day,
            isOpen: mondaySchedule.isOpen,
            slots: [...mondaySchedule.slots],
        }));
        setSchedule(newSchedule);
    };

    const removeSlot = (dayIndex: number, slotId: string) => {
        const newSchedule = [...schedule];
        newSchedule[dayIndex].slots = newSchedule[dayIndex].slots.filter(
            (slot) => slot.id !== slotId
        );
        setSchedule(newSchedule);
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
                <Text style={styles.title}>Weekly Schedule</Text>
                <TouchableOpacity style={styles.saveBtn}>
                    <Text style={styles.saveBtnText}>Save</Text>
                </TouchableOpacity>
            </View>

            <ScrollView
                style={styles.content}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.contentContainer}
            >
                {/* Quick Setup Panel */}
                <View style={styles.quickSetupCard}>
                    <View style={styles.quickSetupHeader}>
                        <View>
                            <Text style={styles.quickSetupTitle}>Quick Setup</Text>
                            <Text style={styles.quickSetupSubtitle}>
                                Copy Monday's schedule to the rest of the week
                            </Text>
                        </View>
                        <Copy size={28} color={COLORS.primary} />
                    </View>
                    <TouchableOpacity
                        style={styles.copyBtn}
                        onPress={copyToAllDays}
                        activeOpacity={0.8}
                    >
                        <Text style={styles.copyBtnText}>Copy to All Days</Text>
                    </TouchableOpacity>
                </View>

                {/* Days List */}
                <View style={styles.daysSection}>
                    <Text style={styles.sectionLabel}>Configure Days</Text>

                    {schedule.map((daySchedule, dayIndex) => (
                        <View
                            key={daySchedule.day}
                            style={[
                                styles.dayCard,
                                !daySchedule.isOpen && styles.dayCardClosed,
                            ]}
                        >
                            {/* Day Header */}
                            <View style={styles.dayHeader}>
                                <View>
                                    <Text
                                        style={[
                                            styles.dayName,
                                            !daySchedule.isOpen && styles.dayNameClosed,
                                        ]}
                                    >
                                        {daySchedule.day}
                                    </Text>
                                    <Text
                                        style={[
                                            styles.dayStatus,
                                            daySchedule.isOpen
                                                ? styles.dayStatusOpen
                                                : styles.dayStatusClosed,
                                        ]}
                                    >
                                        {daySchedule.isOpen ? 'Open' : 'Closed'}
                                    </Text>
                                </View>
                                <Switch
                                    value={daySchedule.isOpen}
                                    onValueChange={() => toggleDay(dayIndex)}
                                    trackColor={{ false: '#333', true: COLORS.primary }}
                                    thumbColor="#fff"
                                />
                            </View>

                            {/* Time Slots */}
                            {daySchedule.isOpen && (
                                <View style={styles.slotsContainer}>
                                    {daySchedule.slots.map((slot) => (
                                        <TouchableOpacity
                                            key={slot.id}
                                            style={styles.slotItem}
                                            activeOpacity={0.8}
                                        >
                                            <View style={styles.slotLeft}>
                                                <Clock
                                                    size={20}
                                                    color={COLORS.textSecondary}
                                                />
                                                <View>
                                                    <Text style={styles.slotTime}>
                                                        {slot.startTime} - {slot.endTime}
                                                    </Text>
                                                    <Text style={styles.slotLabel}>
                                                        {slot.label}
                                                    </Text>
                                                </View>
                                            </View>
                                            <TouchableOpacity
                                                style={styles.removeSlotBtn}
                                                onPress={() =>
                                                    removeSlot(dayIndex, slot.id)
                                                }
                                            >
                                                <X size={20} color={COLORS.textMuted} />
                                            </TouchableOpacity>
                                        </TouchableOpacity>
                                    ))}

                                    <TouchableOpacity
                                        style={styles.addSlotBtn}
                                        activeOpacity={0.8}
                                    >
                                        <PlusCircle
                                            size={20}
                                            color={COLORS.primary}
                                        />
                                        <Text style={styles.addSlotBtnText}>
                                            Add Time Slot
                                        </Text>
                                    </TouchableOpacity>
                                </View>
                            )}
                        </View>
                    ))}
                </View>

                {/* Bottom Spacer */}
                <View style={styles.bottomSpacer} />
            </ScrollView>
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
        borderBottomColor: COLORS.white5,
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
    saveBtn: {
        paddingHorizontal: 8,
        paddingVertical: 8,
    },
    saveBtnText: {
        fontSize: 16,
        fontWeight: '700',
        color: COLORS.primary,
    },
    content: {
        flex: 1,
    },
    contentContainer: {
        padding: 16,
    },
    quickSetupCard: {
        backgroundColor: COLORS.surfaceDark,
        borderRadius: 16,
        padding: 16,
        borderWidth: 1,
        borderColor: COLORS.white10,
        marginBottom: 24,
    },
    quickSetupHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 12,
    },
    quickSetupTitle: {
        fontSize: 16,
        fontWeight: '700',
        color: COLORS.textPrimary,
    },
    quickSetupSubtitle: {
        fontSize: 14,
        color: COLORS.textSecondary,
        marginTop: 4,
    },
    copyBtn: {
        backgroundColor: `${COLORS.primary}10`,
        borderRadius: 10,
        paddingVertical: 12,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: `${COLORS.primary}50`,
    },
    copyBtnText: {
        fontSize: 14,
        fontWeight: '700',
        color: COLORS.primary,
    },
    daysSection: {
        gap: 16,
    },
    sectionLabel: {
        fontSize: 12,
        fontWeight: '700',
        color: COLORS.textSecondary,
        textTransform: 'uppercase',
        letterSpacing: 1,
        marginBottom: 8,
        paddingLeft: 4,
    },
    dayCard: {
        backgroundColor: COLORS.surfaceDark,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: COLORS.white10,
        overflow: 'hidden',
    },
    dayCardClosed: {
        borderColor: COLORS.white5,
        opacity: 0.8,
    },
    dayHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 16,
        minHeight: 64,
    },
    dayName: {
        fontSize: 18,
        fontWeight: '600',
        color: COLORS.textPrimary,
    },
    dayNameClosed: {
        color: COLORS.textSecondary,
        fontWeight: '500',
    },
    dayStatus: {
        fontSize: 12,
        fontWeight: '500',
        marginTop: 2,
    },
    dayStatusOpen: {
        color: COLORS.primary,
    },
    dayStatusClosed: {
        color: COLORS.textMuted,
    },
    slotsContainer: {
        paddingHorizontal: 16,
        paddingBottom: 16,
        gap: 12,
    },
    slotItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: '#1E1E1E',
        borderRadius: 10,
        padding: 12,
        borderWidth: 1,
        borderColor: COLORS.white5,
    },
    slotLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    slotTime: {
        fontSize: 14,
        fontWeight: '500',
        color: COLORS.textPrimary,
        fontVariant: ['tabular-nums'],
    },
    slotLabel: {
        fontSize: 12,
        color: COLORS.textMuted,
        marginTop: 2,
    },
    removeSlotBtn: {
        padding: 8,
        borderRadius: 20,
    },
    addSlotBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        paddingVertical: 8,
        paddingHorizontal: 4,
    },
    addSlotBtnText: {
        fontSize: 14,
        fontWeight: '700',
        color: COLORS.primary,
    },
    bottomSpacer: {
        height: 24,
    },
});

export default EditScheduleScreen;
