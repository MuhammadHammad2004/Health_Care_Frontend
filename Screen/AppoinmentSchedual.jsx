import { useNavigation } from '@react-navigation/native';
import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Dimensions,
  StatusBar,
  Image,
  FlatList,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const { width, height } = Dimensions.get('window');

const ScheduleAppointment = () => {
  const [selectedDate, setSelectedDate] = useState(5);
  const [selectedTime, setSelectedTime] = useState('09:30 AM');
  const [selectedDoctor, setSelectedDoctor] = useState(1);

  const calendarDays = [
    { day: '', disabled: true },
    { day: '', disabled: true },
    { day: '', disabled: true },
    { day: '1', disabled: true },
    { day: '2', disabled: true },
    { day: '3', disabled: true },
    { day: '4', disabled: true },
    { day: '5', disabled: false },
    { day: '6', disabled: false },
    { day: '7', disabled: false },
    { day: '8', disabled: false },
    { day: '9', disabled: false },
    { day: '10', disabled: false },
    { day: '11', disabled: false },
    { day: '12', disabled: false },
    { day: '13', disabled: false },
    { day: '14', disabled: false },
    { day: '15', disabled: false },
    { day: '16', disabled: false },
    { day: '17', disabled: false },
    { day: '18', disabled: false },
    { day: '19', disabled: false },
    { day: '20', disabled: false },
    { day: '21', disabled: false },
    { day: '22', disabled: false },
    { day: '23', disabled: false },
    { day: '24', disabled: false },
    { day: '25', disabled: false },
    { day: '26', disabled: false },
    { day: '27', disabled: false },
    { day: '28', disabled: false },
    { day: '29', disabled: false },
    { day: '30', disabled: false },
    { day: '31', disabled: false },
  ];

  const weekDays = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

  const doctors = [
    {
      id: 1,
      name: 'Dr. Evelyn Reed',
      specialty: 'Cardiologist',
      rating: '4.9 (129 reviews)',
      avatar:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuDQhBOE9hbQe8pnc3snq_K1r8FxABeCV4Q8MklBmYS9bTqLm5WuA_WzVxuycTgrZ62N1uX6o1tHyQTAjpmktU_dmPJWgZW9y302aJHcuv2ExFQebk_TMCIByAurOTMLbnKrkBjkImpcJB3iVzYZzLME1qC-W5Iei6HT32qyOllLXF0i_yxTRMV1OO2Yo8y0vjbQ1b7XclaTkP4yloMfEWJnLFKu5OdmZ_DZExHFQjTM2d2nVJoUzZTfYAwhduovfpwbgk_ird9Kfw',
      selected: true,
    },
    {
      id: 2,
      name: 'Dr. Marcus Chen',
      specialty: 'Dermatologist',
      rating: '4.8 (97 reviews)',
      avatar:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuBDPEQfT8WJG7zzADspHG1D0B8PS1tQHlfeNt6d2jXbcApa50RPiZLrEZg0p1p5SbR22KHvtOf52z6QQw88B7R6xq1pX2DhoA_AHoDliPCvw1d_IoAGNYXNtBFsWsevxMo5HVe6wus4CUVRu1zM_zKLmcFdzF4OR84tDlifa8We7toe3E568UgUNt09nerLhk4vS23-RL-Ku6fApyGoUSGbAnYAFjRx7egzq1oQPKtXpL-pOkNcg5cHeAd6OUZqdJmxF45VMgBm6Q',
      selected: false,
    },
  ];

  const timeSlots = {
    morning: [
      { time: '09:00 AM', available: true },
      { time: '09:30 AM', available: true },
      { time: '10:00 AM', available: true },
      { time: '10:30 AM', available: true },
      { time: '11:00 AM', available: true },
    ],
    afternoon: [
      { time: '02:00 PM', available: true },
      { time: '02:30 PM', available: true },
      { time: '03:00 PM', available: true },
      { time: '03:30 PM', available: true },
      { time: '04:00 PM', available: true },
    ],
  };

  const navigationSteps = [
    { id: 1, title: 'Date', active: true },
    { id: 2, title: 'Doctor', active: false },
    { id: 3, title: 'Time', active: false },
  ];

  const navigate = useNavigation();

  const handleConfirmAppointment = () => {
    navigate.navigate('AppointmentConfirmed');
    console.log('Appointment confirmed:', {
      date: selectedDate,
      doctor: doctors.find(d => d.id === selectedDoctor)?.name,
      time: selectedTime,
    });
  };

  const renderCalendarDay = ({ item, index }) => {
    if (item.disabled && !item.day) {
      return <View style={styles.calendarDayEmpty} />;
    }

    if (item.disabled) {
      return (
        <View style={styles.calendarDayDisabled}>
          <Text style={styles.calendarDayTextDisabled}>{item.day}</Text>
        </View>
      );
    }

    const isSelected = parseInt(item.day) === selectedDate;

    return (
      <TouchableOpacity
        style={[styles.calendarDay, isSelected && styles.calendarDaySelected]}
        onPress={() => setSelectedDate(parseInt(item.day))}
      >
        <Text
          style={[
            styles.calendarDayText,
            isSelected && styles.calendarDayTextSelected,
          ]}
        >
          {item.day}
        </Text>
      </TouchableOpacity>
    );
  };

  const renderDoctorCard = ({ item }) => (
    <TouchableOpacity
      style={[styles.doctorCard, item.selected && styles.doctorCardSelected]}
      onPress={() => setSelectedDoctor(item.id)}
    >
      <Image source={{ uri: item.avatar }} style={styles.doctorAvatar} />
      <Text style={styles.doctorName}>{item.name}</Text>
      <Text style={styles.doctorSpecialty}>{item.specialty}</Text>
      <View style={styles.ratingContainer}>
        <Icon name="star" size={14} color="#F59E0B" />
        <Text style={styles.ratingText}>{item.rating}</Text>
      </View>
    </TouchableOpacity>
  );

  const renderTimeSlot = (time, available, isSelected) => (
    <TouchableOpacity
      style={[
        styles.timeSlot,
        isSelected && styles.timeSlotSelected,
        !available && styles.timeSlotDisabled,
      ]}
      onPress={() => available && setSelectedTime(time)}
      disabled={!available}
    >
      <Text
        style={[
          styles.timeSlotText,
          isSelected && styles.timeSlotTextSelected,
          !available && styles.timeSlotTextDisabled,
        ]}
      >
        {time}
      </Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F8FAFC" />

      <View style={styles.navigation}>
        {navigationSteps.map(step => (
          <View
            key={step.id}
            style={[styles.navStep, step.active && styles.navStepActive]}
          >
            <Text
              style={[
                styles.navStepText,
                step.active && styles.navStepTextActive,
              ]}
            >
              {step.title}
            </Text>
          </View>
        ))}
      </View>

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Choose a Date</Text>
          <View style={styles.calendarCard}>
            <View style={styles.calendarHeader}>
              <TouchableOpacity style={styles.calendarNavButton}>
                <Icon name="chevron-left" size={20} color="#64748B" />
              </TouchableOpacity>
              <Text style={styles.calendarMonth}>December 2024</Text>
              <TouchableOpacity style={styles.calendarNavButton}>
                <Icon name="chevron-right" size={20} color="#64748B" />
              </TouchableOpacity>
            </View>

            <View style={styles.weekDays}>
              {weekDays.map((day, index) => (
                <Text key={index} style={styles.weekDayText}>
                  {day}
                </Text>
              ))}
            </View>

            <View style={styles.calendarGrid}>
              <FlatList
                data={calendarDays}
                renderItem={renderCalendarDay}
                keyExtractor={(item, index) => index.toString()}
                numColumns={7}
                scrollEnabled={false}
              />
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Select Your Doctor</Text>
          <FlatList
            data={doctors}
            renderItem={renderDoctorCard}
            keyExtractor={item => item.id.toString()}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.doctorsList}
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Available Time Slots</Text>

          <View style={styles.timeSection}>
            <View style={styles.timeSectionHeader}>
              <Icon name="weather-sunny" size={20} color="#22C5E1" />
              <Text style={styles.timeSectionTitle}>Morning</Text>
            </View>
            <View style={styles.timeSlotsGrid}>
              {timeSlots.morning.map((slot, index) => (
                <View key={index} style={styles.timeSlotWrapper}>
                  {renderTimeSlot(
                    slot.time,
                    slot.available,
                    selectedTime === slot.time,
                  )}
                </View>
              ))}
            </View>
          </View>

          <View style={styles.timeSection}>
            <View style={styles.timeSectionHeader}>
              <Icon name="weather-sunset" size={20} color="#22C5E1" />
              <Text style={styles.timeSectionTitle}>Afternoon</Text>
            </View>
            <View style={styles.timeSlotsGrid}>
              {timeSlots.afternoon.map((slot, index) => (
                <View key={index} style={styles.timeSlotWrapper}>
                  {renderTimeSlot(
                    slot.time,
                    slot.available,
                    selectedTime === slot.time,
                  )}
                </View>
              ))}
            </View>
          </View>
        </View>
      </ScrollView>

      <View style={styles.confirmButtonContainer}>
        <TouchableOpacity
          style={styles.confirmButton}
          onPress={handleConfirmAppointment}
        >
          <Text style={styles.confirmButtonText}>Confirm Appointment</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#0F172A',
    textAlign: 'center',
    flex: 1,
    marginRight: 40,
  },
  headerPlaceholder: {
    width: 40,
  },
  navigation: {
    flexDirection: 'row',
    backgroundColor: '#E2E8F0',
    marginHorizontal: 16,
    marginTop: 20,
    marginBottom: 24,
    padding: 4,
    borderRadius: 25,
  },
  navStep: {
    flex: 1,
    paddingVertical: 8,
    alignItems: 'center',
    borderRadius: 20,
  },
  navStepActive: {
    backgroundColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  navStepText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#64748B',
  },
  navStepTextActive: {
    color: '#22C5E1',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingBottom: 100,
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 16,
  },
  calendarCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  calendarHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  calendarNavButton: {
    padding: 4,
  },
  calendarMonth: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0F172A',
  },
  weekDays: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 8,
  },
  weekDayText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#64748B',
    textAlign: 'center',
    width: 32,
  },
  calendarGrid: {},
  calendarDayEmpty: {
    width: 32,
    height: 32,
    margin: 4,
  },
  calendarDay: {
    width: 32,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
    margin: 4,
    borderRadius: 16,
  },
  calendarDaySelected: {
    backgroundColor: '#22C5E1',
  },
  calendarDayDisabled: {
    width: 32,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
    margin: 4,
  },
  calendarDayText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#0F172A',
  },
  calendarDayTextSelected: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  calendarDayTextDisabled: {
    fontSize: 14,
    color: '#64748B',
  },
  doctorsList: {
    gap: 16,
    paddingRight: 16,
  },
  doctorCard: {
    width: 160,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  doctorCardSelected: {
    borderWidth: 2,
    borderColor: '#22C5E1',
    backgroundColor: '#E0F2FE',
  },
  doctorAvatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    marginBottom: 12,
  },
  doctorName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#0F172A',
    textAlign: 'center',
    marginBottom: 4,
  },
  doctorSpecialty: {
    fontSize: 12,
    color: '#64748B',
    textAlign: 'center',
    marginBottom: 8,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  ratingText: {
    fontSize: 12,
    color: '#475569',
  },
  timeSection: {
    marginBottom: 24,
  },
  timeSectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  timeSectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0F172A',
    marginLeft: 8,
  },
  timeSlotsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  timeSlotWrapper: {
    width: (width - 64) / 3,
  },
  timeSlot: {
    paddingVertical: 10,
    paddingHorizontal: 8,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  timeSlotSelected: {
    backgroundColor: '#22C5E1',
  },
  timeSlotDisabled: {
    backgroundColor: '#F1F5F9',
  },
  timeSlotText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#64748B',
  },
  timeSlotTextSelected: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  timeSlotTextDisabled: {
    color: '#94A3B8',
  },
  confirmButtonContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#F8FAFC',
    paddingHorizontal: 16,
    paddingVertical: 16,
    paddingBottom: 32,
  },
  confirmButton: {
    backgroundColor: '#22C5E1',
    paddingVertical: 16,
    borderRadius: 25,
    alignItems: 'center',
    shadowColor: '#22C5E1',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  confirmButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});

export default ScheduleAppointment;
