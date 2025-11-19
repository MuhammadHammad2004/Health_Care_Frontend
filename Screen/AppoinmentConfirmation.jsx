import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  StyleSheet,
  StatusBar,
  SafeAreaView,
} from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialCommunityIcons';

const AppointmentConfirmed = () => {
  const handleAddToCalendar = () => {
    console.log('Add to calendar pressed');
  };

  const handleViewAllAppointments = () => {
    console.log('View all appointments pressed');
  };

  const handleClose = () => {
    console.log('Close pressed');
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.header}>
          <TouchableOpacity style={styles.closeButton} onPress={handleClose}>
            <MaterialIcons name="close" size={20} color="#6B7280" />
          </TouchableOpacity>
        </View>

        <View style={styles.successContainer}>
          <View style={styles.successOuterCircle}>
            <View style={styles.successInnerCircle}>
              <MaterialIcons name="check" size={32} color="#14B8A6" />
            </View>
          </View>
        </View>

        <Text style={styles.title}>Appointment Confirmed</Text>
        <Text style={styles.subtitle}>
          Your appointment with Dr. Emily Carter has been successfully booked.
        </Text>

        <View style={styles.card}>
          <View style={styles.doctorSection}>
            <Image
              source={{
                uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAZjE-vtyEtPrDe5UJRpof71lS6OcZlr7gJ_ogdbUh5m41fssEgOFuIk5MW1dYVuDLK_inCi5pN1eCaz9FZAXII9J3aRSV0Of9UGodazxpr3ZKdhuHyvPs0YMMRO_reTMUDzeddyNcBJjFaEkFqIlIuR0XdTeSNDY2lJgQczf006z5Tx_txs23spBm3TWGAsVQTsjiOoSg3zP1MxJ1E8aELj8_Y5q8ur9nwBUk8Jo5HnPKf-ZXMhAe6pPqOyhuyrEQWLtOqRFJHruxO',
              }}
              style={styles.doctorImage}
            />
            <View>
              <Text style={styles.doctorName}>Dr. Emily Carter</Text>
              <Text style={styles.doctorSpecialty}>General Practitioner</Text>
            </View>
          </View>

          <View style={styles.divider} />

          <View style={styles.detailRow}>
            <View style={styles.iconContainer}>
              <MaterialIcons name="calendar-month" size={24} color="#14B8A6" />
            </View>
            <View>
              <Text style={styles.detailLabel}>Date & Time</Text>
              <Text style={styles.detailValue}>Mon, July 15th at 2:00 PM</Text>
            </View>
          </View>

          <View style={styles.detailRow}>
            <View style={styles.iconContainer}>
              <MaterialIcons name="location-on" size={24} color="#14B8A6" />
            </View>
            <View>
              <Text style={styles.detailLabel}>Location</Text>
              <Text style={styles.detailValue}>
                123 Health Clinic, Suite 200
              </Text>
            </View>
          </View>
        </View>

        <TouchableOpacity
          style={styles.primaryButton}
          onPress={handleAddToCalendar}
        >
          <MaterialIcons name="add-circle" size={24} color="white" />
          <Text style={styles.primaryButtonText}>Add to Calendar</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={handleViewAllAppointments}>
          <Text style={styles.linkText}>View all appointments</Text>
        </TouchableOpacity>
      </ScrollView>

      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem}>
          <MaterialIcons name="home" size={24} color="#9CA3AF" />
          <Text style={styles.navText}>Home</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem}>
          <MaterialIcons name="calendar-month" size={24} color="#14B8A6" />
          <Text style={[styles.navText, styles.activeNavText]}>
            Appointments
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem}>
          <MaterialIcons name="folder" size={24} color="#9CA3AF" />
          <Text style={styles.navText}>Records</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem}>
          <MaterialIcons name="person" size={24} color="#9CA3AF" />
          <Text style={styles.navText}>Profile</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F0FDFA',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingBottom: 20,
  },
  header: {
    alignItems: 'flex-end',
    marginBottom: 32,
    marginTop: 16,
  },
  closeButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(156, 163, 175, 0.5)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  successContainer: {
    alignItems: 'center',
    marginBottom: 24,
  },
  successOuterCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 4,
    borderColor: 'rgba(20, 184, 166, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  successInnerCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: 'rgba(20, 184, 166, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    textAlign: 'center',
    color: '#0F172A',
    marginBottom: 12,
    fontFamily: 'Poppins-Bold',
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    color: '#64748B',
    marginBottom: 32,
    paddingHorizontal: 16,
    lineHeight: 22,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 24,
    marginBottom: 32,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
  },
  doctorSection: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingBottom: 16,
  },
  doctorImage: {
    width: 48,
    height: 48,
    borderRadius: 24,
    marginRight: 16,
  },
  doctorName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0F172A',
  },
  doctorSpecialty: {
    fontSize: 14,
    color: '#64748B',
    marginTop: 2,
  },
  divider: {
    height: 1,
    backgroundColor: '#E5E7EB',
    marginBottom: 16,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(20, 184, 166, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  detailLabel: {
    fontSize: 14,
    color: '#64748B',
  },
  detailValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0F172A',
    marginTop: 2,
  },
  primaryButton: {
    backgroundColor: '#14B8A6',
    borderRadius: 12,
    paddingVertical: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
    shadowColor: '#14B8A6',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  primaryButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  linkText: {
    color: '#14B8A6',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
  bottomNav: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    paddingVertical: 12,
    paddingHorizontal: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: -2,
    },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 5,
  },
  navItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  navText: {
    fontSize: 12,
    color: '#9CA3AF',
    marginTop: 4,
  },
  activeNavText: {
    color: '#14B8A6',
    fontWeight: '600',
  },
});

export default AppointmentConfirmed;
