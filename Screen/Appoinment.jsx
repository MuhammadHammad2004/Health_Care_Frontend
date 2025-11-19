import { useNavigation } from '@react-navigation/native';
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Dimensions,
  StatusBar,
  Image,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const { width, height } = Dimensions.get('window');

const Appointments = () => {
  const upcomingAppointment = {
    doctor: {
      name: 'Dr. Evelyn Reed',
      specialty: 'Cardiology Check-up',
      avatar:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuCu53RpObWMeqFS6uhysyjp9V18zeflaSlfb690E6Xh6FhEkZamD5nSeIRHAQgu8P9tcGmo7Ezcp92b0c0dyKQcNB0-xyHRVhe68d7p-zyiLApan-EuO84Zg9sQirByg8j0Ki2AL1ZAqM8jW1kyvwf847f87tEfEA550iZMmvxeyk6BmprLSarqER8eUugfQwEO0VMFv8_95WbHvBEpqokYXFBZy5u9peqqtGMi-gYwzdQJmFvaFDHEgRxCCCuIKe-zfv-w5ECOwQ',
    },
    date: 'Mon, May 20',
    time: '10:30 AM',
  };

  const pastAppointments = [
    {
      id: 1,
      doctor: 'Dr. Michael Chen',
      specialty: 'Dermatology',
      date: 'Apr 15, 2024',
      status: 'completed',
      icon: 'skin',
      iconType: 'image',
      iconUrl:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuCYBNPBYfl_qOvMk3fpK2n7gJtulLVCWzx9ZEixuF0KArCYM0xye6d2tmQj6cWsii0sY5dkGs4PpK2FwxlEQY1JlMtllVShQMEFgfleGLmANsRAJPpex8APknEQsS8lVYUztUq_acNBfewZ4lVCWSdA0wC88R8n8Tl0P0V2bWtplU5xDGBg2hkxc7SOjHUSnQTssHbrnMEgJy3tqBWU72P0OclI4n3yhOW7shKLVpuC7Bd_hEOPPhvM8Nu80-ZlZ0n-1lX7ZJXL0A',
    },
    {
      id: 2,
      doctor: 'Dr. Sarah Jenkins',
      specialty: 'Dental Cleaning',
      date: 'Mar 22, 2024',
      status: 'canceled',
      icon: 'tooth-outline',
      iconType: 'icon',
    },
  ];

  const getStatusStyles = status => {
    switch (status) {
      case 'completed':
        return {
          container: styles.completedContainer,
          text: styles.completedText,
          icon: 'check-circle',
        };
      case 'canceled':
        return {
          container: styles.canceledContainer,
          text: styles.canceledText,
          icon: 'close-circle',
        };
      default:
        return {
          container: styles.completedContainer,
          text: styles.completedText,
          icon: 'check-circle',
        };
    }
  };

  const navigatio = useNavigation();

  const scheduleConfirmation_Handler = () => {
    navigatio.navigate('ScheduleAppointment');
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F7F8FA" />

      <View style={styles.header}>
        <TouchableOpacity style={styles.headerButton}>
          <Icon name="arrow-left" size={24} color="#2D3748" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Appointments</Text>
        <TouchableOpacity style={styles.headerButton}>
          <Icon name="bell-outline" size={24} color="#2D3748" />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Upcoming</Text>
            <TouchableOpacity
              style={styles.scheduleButton}
              onPress={scheduleConfirmation_Handler}
            >
              <Icon name="plus" size={16} color="#3182CE" />
              <Text style={styles.scheduleButtonText}>Schedule New</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.upcomingCard}>
            <View style={styles.upcomingHeader}>
              <View style={styles.doctorInfo}>
                <Image
                  source={{ uri: upcomingAppointment.doctor.avatar }}
                  style={styles.doctorAvatar}
                />
                <View style={styles.doctorDetails}>
                  <Text style={styles.appointmentType}>
                    Cardiology Check-up
                  </Text>
                  <Text style={styles.doctorName}>
                    {upcomingAppointment.doctor.name}
                  </Text>
                </View>
              </View>
              <TouchableOpacity style={styles.moreButton}>
                <Icon name="dots-vertical" size={20} color="#FFFFFF" />
              </TouchableOpacity>
            </View>

            <View style={styles.appointmentTimeGrid}>
              <View style={styles.timeItem}>
                <Icon name="calendar" size={18} color="#FFFFFF" />
                <Text style={styles.timeText}>{upcomingAppointment.date}</Text>
              </View>
              <View style={styles.timeItem}>
                <Icon name="clock-outline" size={18} color="#FFFFFF" />
                <Text style={styles.timeText}>{upcomingAppointment.time}</Text>
              </View>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Past</Text>

          <View style={styles.pastAppointmentsList}>
            {pastAppointments.map(appointment => {
              const statusStyles = getStatusStyles(appointment.status);

              return (
                <View key={appointment.id} style={styles.pastAppointmentCard}>
                  <View style={styles.pastAppointmentHeader}>
                    <View style={styles.pastDoctorInfo}>
                      <View
                        style={[
                          styles.pastIconContainer,
                          statusStyles.container,
                        ]}
                      >
                        {appointment.iconType === 'image' ? (
                          <Image
                            source={{ uri: appointment.iconUrl }}
                            style={styles.pastIconImage}
                          />
                        ) : (
                          <Icon
                            name={appointment.icon}
                            size={24}
                            color={statusStyles.text.color}
                          />
                        )}
                      </View>
                      <View style={styles.pastDoctorDetails}>
                        <Text style={styles.pastDoctorName}>
                          {appointment.doctor}
                        </Text>
                        <Text style={styles.pastDoctorSpecialty}>
                          {appointment.specialty}
                        </Text>
                        <Text style={styles.pastAppointmentDate}>
                          {appointment.date}
                        </Text>
                      </View>
                    </View>

                    <View style={[styles.statusBadge, statusStyles.container]}>
                      <Icon
                        name={statusStyles.icon}
                        size={14}
                        color={statusStyles.text.color}
                      />
                      <Text style={[styles.statusText, statusStyles.text]}>
                        {appointment.status.charAt(0).toUpperCase() +
                          appointment.status.slice(1)}
                      </Text>
                    </View>
                  </View>
                </View>
              );
            })}
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F8FA',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#F7F8FA',
  },
  headerButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2D3748',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingVertical: 20,
    paddingBottom: 80,
  },
  section: {
    marginBottom: 32,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#2D3748',
  },
  scheduleButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#EBF8FF',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 25,
  },
  scheduleButtonText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#3182CE',
  },
  upcomingCard: {
    backgroundColor: '#32C4C4',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  upcomingHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  doctorInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    flex: 1,
  },
  doctorAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  doctorDetails: {
    flex: 1,
  },
  appointmentType: {
    fontSize: 14,
    color: '#FFFFFF',
    opacity: 0.9,
    marginBottom: 4,
  },
  doctorName: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  moreButton: {
    padding: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 20,
  },
  appointmentTimeGrid: {
    flexDirection: 'row',
    gap: 12,
  },
  timeItem: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    padding: 12,
    borderRadius: 12,
    backdropFilter: 'blur(10px)',
  },
  timeText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#FFFFFF',
  },
  pastAppointmentsList: {
    gap: 12,
  },
  pastAppointmentCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  pastAppointmentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  pastDoctorInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    flex: 1,
  },
  pastIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  pastIconImage: {
    width: 24,
    height: 24,
  },
  pastDoctorDetails: {
    flex: 1,
  },
  pastDoctorName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#2D3748',
    marginBottom: 2,
  },
  pastDoctorSpecialty: {
    fontSize: 14,
    color: '#718096',
    marginBottom: 4,
  },
  pastAppointmentDate: {
    fontSize: 12,
    color: '#718096',
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 25,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '500',
  },
  completedContainer: {
    backgroundColor: '#E6FFFA',
  },
  completedText: {
    color: '#239488',
  },
  canceledContainer: {
    backgroundColor: '#FFF5F5',
  },
  canceledText: {
    color: '#E53E3E',
  },
});

export default Appointments;
