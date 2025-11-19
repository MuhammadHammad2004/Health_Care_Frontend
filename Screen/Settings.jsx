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

const ProfileSettings = () => {
  const userData = {
    name: 'Sophia Carter',
    patientId: '123456',
    avatar:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCWejbzvwdZbvCQB-dPtuQfuBk8vMnTthQVdLSpVKXeX_eUVgXT50z8RcdEZ-zfndQf89FiUdMCa6ZZdXDevRCvhbIaq92tfw3HNYX07NV5UuXKM2HpNtdKV7cYY-XbC1Dh5GWUJOQbia-J_WyxiAJ-QJlgDwwEMtUc3VhSpAeltXqQumIe8OmU96Se0eUZrN1701vFB16-LjBMnWoftfPuCw1djGnPkIuZMmGoLgi3sLHC_4WJRfL3fcGYmYyg9-Kyqt9khShWqQ',
    email: 'sophia.carter@email.com',
    phone: '(555) 123-4567',
    address: '123 Main St, Anytown, USA',
  };

  const personalInfo = [
    {
      id: 1,
      icon: 'email-outline',
      title: 'Email',
      value: userData.email,
      iconColor: '#3B82F6',
      backgroundColor: '#E0F2FE',
    },
    {
      id: 2,
      icon: 'phone',
      title: 'Phone Number',
      value: userData.phone,
      iconColor: '#10B981',
      backgroundColor: '#D1FAE5',
    },
    {
      id: 3,
      icon: 'map-marker-outline',
      title: 'Address',
      value: userData.address,
      iconColor: '#8B5CF6',
      backgroundColor: '#F3E8FF',
    },
  ];

  const appPreferences = [
    {
      id: 1,
      icon: 'help-circle-outline',
      title: 'Help & Support',
      iconColor: '#2563EB',
      backgroundColor: '#DBEAFE',
    },
    {
      id: 2,
      icon: 'translate',
      title: 'Language',
      value: 'English',
      iconColor: '#D97706',
      backgroundColor: '#FEF3C7',
    },
  ];

  const navigate = useNavigation();

  const FAQ_Handler = () => {
    navigate.navigate('HelpSupport');
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#E0F2FE" />

      <View style={styles.headerBackground}>
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton}>
            <Icon name="arrow-left" size={24} color="#333333" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Profile & Settings</Text>
          <View style={styles.headerPlaceholder} />
        </View>

        <View style={styles.profileSection}>
          <View style={styles.avatarContainer}>
            <Image source={{ uri: userData.avatar }} style={styles.avatar} />
            <TouchableOpacity style={styles.editButton}>
              <Icon name="pencil" size={16} color="#FFFFFF" />
            </TouchableOpacity>
          </View>
          <Text style={styles.userName}>{userData.name}</Text>
          <Text style={styles.patientId}>Patient ID: {userData.patientId}</Text>
        </View>
      </View>

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Personal Information</Text>
          <View style={styles.infoList}>
            {personalInfo.map(item => (
              <View key={item.id} style={styles.infoItem}>
                <View
                  style={[
                    styles.infoIcon,
                    { backgroundColor: item.backgroundColor },
                  ]}
                >
                  <Icon name={item.icon} size={24} color={item.iconColor} />
                </View>
                <View style={styles.infoContent}>
                  <Text style={styles.infoLabel}>{item.title}</Text>
                  <Text style={styles.infoValue}>{item.value}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>App Preferences</Text>
          <View style={styles.preferencesList}>
            {appPreferences.map(item => (
              <TouchableOpacity key={item.id} onPress={FAQ_Handler}>
                <View
                  style={[
                    styles.preferenceIcon,
                    { backgroundColor: item.backgroundColor },
                  ]}
                >
                  <Icon name={item.icon} size={24} color={item.iconColor} />
                </View>
                <Text style={styles.preferenceTitle}>{item.title}</Text>
                <View style={styles.preferenceRight}>
                  {item.value && (
                    <Text style={styles.preferenceValue}>{item.value}</Text>
                  )}
                  <Icon name="chevron-right" size={20} color="#6B7280" />
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Logout</Text>
          <View style={styles.preferencesList}>
            <TouchableOpacity>
              <View
                style={[
                  styles.preferenceIcon,
                  { backgroundColor: item.backgroundColor },
                ]}
              ></View>
              <View style={styles.preferenceRight}>
                <Icon name="chevron-right" size={20} color="#6B7280" />
              </View>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFF',
  },
  headerBackground: {
    backgroundColor: '#E0F2FE',
    paddingTop: 4,
    paddingHorizontal: 10,
    paddingBottom: 40,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  backButton: {
    padding: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
    borderRadius: 20,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333333',
  },
  headerPlaceholder: {
    width: 40,
  },
  profileSection: {
    alignItems: 'center',
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: 16,
  },
  avatar: {
    width: 112,
    height: 112,
    borderRadius: 56,
    borderWidth: 4,
    borderColor: '#FFFFFF',
  },
  editButton: {
    position: 'absolute',
    bottom: 4,
    right: 4,
    backgroundColor: '#2DD4BF',
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },
  userName: {
    fontSize: 24,
    fontWeight: '700',
    color: '#333333',
    marginBottom: 4,
  },
  patientId: {
    fontSize: 14,
    color: '#6B7280',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 80,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333333',
    marginBottom: 16,
  },
  infoList: {
    gap: 16,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  infoIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  infoContent: {
    marginLeft: 16,
    flex: 1,
  },
  infoLabel: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 2,
  },
  infoValue: {
    fontSize: 16,
    fontWeight: '500',
    color: '#333333',
  },
  preferencesList: {
    gap: 8,
  },
  preferenceItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  preferenceIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  preferenceTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#333333',
    marginLeft: 16,
    flex: 1,
  },
  preferenceRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  preferenceValue: {
    fontSize: 14,
    color: '#6B7280',
  },
});

export default ProfileSettings;
