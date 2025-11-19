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

const Dashboard = () => {
  const userData = {
    name: 'Sarah',
    avatar:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAyMVQQsvERblBd_uk6on3BHHXgCUACryIPUwBneMiKZIyf9w1MteVp8wrCWS4CVmUhwW80gnh45C65STkCwcLjVKYVUe-GCyfZRZETeh2pQbg699rDZ3rXwuwXU4b0EGFB53jNxUo0M9qKfLoRw-MeFE33XQpq5NdpWWGct1Z82jgOiIlXTS3wvx_HjELHsSRcXwSKAsWfSup77xIu8S3KgdEqZy_pci8N-W5pme-OTSF0946QxVz1TKy380HX8D9K9Otfs0HSsg',
  };

  const appointmentData = {
    doctor: {
      name: 'Dr. Evelyn Reed',
      specialty: 'Cardiologist',
      avatar:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuCwn0TcV9dnVrjf1dzNH-zfmBNe6h_-375DA6xKeweHx3JSpoSMiUkW6sdRfbmquLC4bfhLsjAeGSfiGh4NrY9skm3ct-KT3tvmKaIqOCzJcBzWq1Xc-TsZQw2-iVp8UPu7l8Fl3mc95EQFLStEe1tBAQsliALrc9OmJpzDRpsZR4iidLGiGD75cNgtSQ_iusH0oh1iHoLY6woCpbLkqNaq2x0gdGIXVoI7HwI373HmvhHwwcUbt_bf5T1iNJk4y7vCuUh5Tou37Q',
    },
    date: 'Mon, 23 Oct • 10:00 AM',
  };

  const healthMetrics = [
    {
      title: 'Heart Rate',
      value: '72',
      unit: 'BPM',
      trend: 'up',
      change: '2%',
    },
    {
      title: 'Blood Pressure',
      value: '120/80',
      unit: '',
      trend: 'down',
      change: '-1%',
    },
    { title: 'Steps', value: '8,450', unit: '', trend: 'up', change: '12%' },
    { title: 'Sleep', value: '7h 30m', unit: '', trend: 'up', change: '7%' },
  ];

  const quickActions = [
    { icon: 'calendar-plus', label: 'Book Visit' },
    { icon: 'account-search', label: 'Find Doctor' },
    { icon: 'file-document-multiple', label: 'My Records' },
    { icon: 'message-text', label: 'Messages' },
  ];

  const getTrendIcon = trend => {
    return trend === 'up' ? 'arrow-up' : 'arrow-down';
  };

  const getTrendColor = trend => {
    return trend === 'up' ? '#10B981' : '#EF4444';
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F8F9FA" />

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.header}>
          <View style={styles.userInfo}>
            <Image source={{ uri: userData.avatar }} style={styles.avatar} />
            <View>
              <Text style={styles.greeting}>Hello, {userData.name}</Text>
            </View>
          </View>
          <TouchableOpacity style={styles.notificationButton}>
            <Icon name="bell-outline" size={24} color="#6C757D" />
          </TouchableOpacity>
        </View>

        <View style={styles.card}>
          <View style={styles.appointmentHeader}>
            <Image
              source={{ uri: appointmentData.doctor.avatar }}
              style={styles.doctorAvatar}
            />
            <View style={styles.doctorInfo}>
              <Text style={styles.appointmentLabel}>
                Your upcoming appointment
              </Text>
              <Text style={styles.doctorName}>
                {appointmentData.doctor.name}
              </Text>
              <Text style={styles.doctorSpecialty}>
                {appointmentData.doctor.specialty}
              </Text>
            </View>
          </View>

          <View style={styles.appointmentTime}>
            <Icon name="calendar" size={18} color="#6C757D" />
            <Text style={styles.appointmentDate}>{appointmentData.date}</Text>
          </View>

          <View style={styles.appointmentActions}>
            <TouchableOpacity style={styles.secondaryButton}>
              <Text style={styles.secondaryButtonText}>Reschedule</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.primaryButton}>
              <Text style={styles.primaryButtonText}>View Details</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.quickActionsGrid}>
          {quickActions.map((action, index) => (
            <TouchableOpacity key={index} style={styles.quickActionCard}>
              <View style={styles.quickActionIcon}>
                <Icon name={action.icon} size={24} color="#00A9FF" />
              </View>
              <Text style={styles.quickActionLabel}>{action.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.healthSection}>
          <Text style={styles.sectionTitle}>Health Overview</Text>
          <View style={styles.healthGrid}>
            {healthMetrics.map((metric, index) => (
              <View key={index} style={styles.healthCard}>
                <Text style={styles.healthMetricTitle}>{metric.title}</Text>
                <Text style={styles.healthMetricValue}>
                  {metric.value}{' '}
                  {metric.unit && (
                    <Text style={styles.healthMetricUnit}>{metric.unit}</Text>
                  )}
                </Text>
                <View style={styles.trendContainer}>
                  <Icon
                    name={getTrendIcon(metric.trend)}
                    size={16}
                    color={getTrendColor(metric.trend)}
                  />
                  <Text
                    style={[
                      styles.trendText,
                      { color: getTrendColor(metric.trend) },
                    ]}
                  >
                    {metric.change}
                  </Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.reminderCard}>
          <View style={styles.reminderInfo}>
            <Text style={styles.reminderTitle}>New Medicine Reminder</Text>
            <Text style={styles.reminderSubtitle}>
              Reminders will be sent at the scheduled times.
            </Text>
          </View>
          <TouchableOpacity style={styles.reminderButton}>
            <Text style={styles.reminderButtonText}>Add New</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingVertical: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
  },
  greeting: {
    fontSize: 24,
    fontWeight: '700',
    color: '#212529',
  },
  notificationButton: {
    padding: 8,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  appointmentHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 16,
    marginBottom: 16,
  },
  doctorAvatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
  },
  doctorInfo: {
    flex: 1,
  },
  appointmentLabel: {
    fontSize: 12,
    color: '#6C757D',
    marginBottom: 4,
  },
  doctorName: {
    fontSize: 18,
    fontWeight: '700',
    color: '#212529',
    marginBottom: 2,
  },
  doctorSpecialty: {
    fontSize: 14,
    color: '#6C757D',
  },
  appointmentTime: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#E5E5E5',
    marginBottom: 16,
  },
  appointmentDate: {
    fontSize: 14,
    fontWeight: '500',
    color: '#6C757D',
  },
  appointmentActions: {
    flexDirection: 'row',
    gap: 12,
  },
  secondaryButton: {
    flex: 1,
    backgroundColor: '#E7F7FF',
    paddingVertical: 12,
    borderRadius: 25,
    alignItems: 'center',
  },
  secondaryButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#00A9FF',
  },
  primaryButton: {
    flex: 1,
    backgroundColor: '#00A9FF',
    paddingVertical: 12,
    borderRadius: 25,
    alignItems: 'center',
  },
  primaryButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  quickActionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 24,
  },
  quickActionCard: {
    width: (width - 56) / 2,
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
  quickActionIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#E7F7FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  quickActionLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#212529',
    textAlign: 'center',
  },
  healthSection: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#212529',
    marginBottom: 16,
  },
  healthGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  healthCard: {
    width: (width - 56) / 2,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  healthMetricTitle: {
    fontSize: 14,
    color: '#6C757D',
    marginBottom: 4,
  },
  healthMetricValue: {
    fontSize: 24,
    fontWeight: '700',
    color: '#212529',
    marginBottom: 8,
  },
  healthMetricUnit: {
    fontSize: 16,
    fontWeight: '400',
  },
  trendContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  trendText: {
    fontSize: 12,
    fontWeight: '500',
  },
  reminderCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  reminderInfo: {
    flex: 1,
  },
  reminderTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#212529',
    marginBottom: 4,
  },
  reminderSubtitle: {
    fontSize: 14,
    color: '#6C757D',
  },
  reminderButton: {
    backgroundColor: '#00A9FF',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 25,
  },
  reminderButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});

export default Dashboard;
