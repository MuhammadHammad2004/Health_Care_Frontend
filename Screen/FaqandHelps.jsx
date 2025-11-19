import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Dimensions,
  StatusBar,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const { width, height } = Dimensions.get('window');

const HelpSupport = ({ navigation }) => {
  const [expandedItems, setExpandedItems] = useState({});

  const faqItems = [
    {
      id: 1,
      question: 'How do I schedule an appointment?',
      answer:
        'You can schedule an appointment by going to the Appointments tab and clicking the "Schedule New" button. Select your preferred date, doctor, and time slot.',
    },
    {
      id: 2,
      question: 'Can I view my medical records?',
      answer:
        'Yes, all your medical records are available in the Records tab. You can view lab results, prescriptions, and other medical documents.',
    },
    {
      id: 3,
      question: 'How do I contact my doctor?',
      answer:
        'You can contact your doctor through the Messages section in the app or by calling their office directly using the contact information provided in their profile.',
    },
    {
      id: 4,
      question: 'What if I need to cancel?',
      answer:
        'You can cancel appointments by going to the Appointments tab, selecting the appointment, and clicking the "Cancel" button. Please cancel at least 24 hours in advance.',
    },
    {
      id: 5,
      question: 'Is my data secure?',
      answer:
        'Yes, we use industry-standard encryption and security measures to protect your personal health information. Your data is stored securely and is HIPAA compliant.',
    },
  ];

  const navItems = [
    { icon: 'home', label: 'Home', active: false },
    { icon: 'calendar-month', label: 'Appointments', active: false },
    { icon: 'folder-open', label: 'Records', active: false },
    { icon: 'account', label: 'Profile', active: true },
  ];

  const toggleItem = id => {
    setExpandedItems(prev => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleBack = () => {
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F0F9FF" />

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.titleSection}>
          <Text style={styles.mainTitle}>FAQs</Text>
          <Text style={styles.subtitle}>Find answers to common questions.</Text>
        </View>

        <View style={styles.faqContainer}>
          {faqItems.map(item => (
            <View key={item.id} style={styles.faqItem}>
              <TouchableOpacity
                style={styles.faqHeader}
                onPress={() => toggleItem(item.id)}
              >
                <Text style={styles.faqQuestion} numberOfLines={2}>
                  {item.question}
                </Text>
                <View style={styles.expandButton}>
                  <Icon
                    name={expandedItems[item.id] ? 'minus' : 'plus'}
                    size={20}
                    color="#00B9F1"
                  />
                </View>
              </TouchableOpacity>

              {expandedItems[item.id] && (
                <View style={styles.faqAnswer}>
                  <Text style={styles.answerText}>{item.answer}</Text>
                </View>
              )}
            </View>
          ))}
        </View>
      </ScrollView>

      <View style={styles.bottomNav}>
        {navItems.map((item, index) => (
          <TouchableOpacity key={index} style={styles.navItem}>
            <Icon
              name={item.icon}
              size={24}
              color={item.active ? '#00B9F1' : '#64748B'}
            />
            <Text
              style={[
                styles.navLabel,
                { color: item.active ? '#00B9F1' : '#64748B' },
              ]}
            >
              {item.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F0F9FF',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#F0F9FF',
    borderBottomWidth: 1,
    borderBottomColor: '#E0F2FE',
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1E293B',
  },
  headerPlaceholder: {
    width: 40,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingVertical: 32,
    paddingBottom: 80,
  },
  titleSection: {
    marginBottom: 32,
  },
  mainTitle: {
    fontSize: 36,
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#64748B',
  },
  faqContainer: {
    gap: 16,
  },
  faqItem: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
    overflow: 'hidden',
  },
  faqHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
  },
  faqQuestion: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1E293B',
    flex: 1,
    marginRight: 16,
  },
  expandButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(0, 185, 241, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  faqAnswer: {
    paddingHorizontal: 20,
    paddingBottom: 20,
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
  },
  answerText: {
    fontSize: 14,
    color: '#64748B',
    lineHeight: 20,
  },
  bottomNav: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E0F2FE',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    height: 64,
    paddingHorizontal: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 4,
  },
  navItem: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  navLabel: {
    fontSize: 12,
    fontWeight: '500',
    marginTop: 4,
  },
});

export default HelpSupport;
