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
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const { width, height } = Dimensions.get('window');

const Welcome = () => {
  const navigation = useNavigation();
  const SignupPage_Handler = () => {
    navigation.navigate('Signup');
  };
  const loginPage_Handler = () => {
    navigation.navigate('Login');
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
    >
      <StatusBar barStyle="dark-content" backgroundColor="#E0F2F1" />

      <View style={styles.mainContent}>
        <View style={styles.iconContainer}>
          <View style={styles.iconBackground}>
            <View style={styles.iconCircle}>
              <Icon name="heart-pulse" size={32} color="#006A71" />
            </View>
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.title}>Your Health, Simplified</Text>
          <Text style={styles.subtitle}>
            Manage appointments and track your well-being with ease.
          </Text>

          <TouchableOpacity onPress={SignupPage_Handler} style={styles.button}>
            <Text style={styles.buttonText}>Create Your Account</Text>
          </TouchableOpacity>

          <View style={styles.signInContainer}>
            <Text style={styles.signInText}>
              Already have an account?
              <Text onPress={loginPage_Handler}>Login</Text>
            </Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E0F2F1',
  },
  contentContainer: {
    flexGrow: 1,
    minHeight: height,
  },
  mainContent: {
    flex: 0.5,
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  iconContainer: {
    flex: 0.5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconBackground: {
    backgroundColor: 'rgba(255, 255, 255, 0.7)',
    padding: 16,
    borderRadius: 100,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  iconCircle: {
    width: 64,
    height: 64,
    backgroundColor: '#00838F',
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
  },
  card: {
    width: '100%',
    maxWidth: 400,
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 32,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 8,
    marginBottom: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1F2937',
    textAlign: 'center',
    marginBottom: 12,
    fontFamily: 'System',
  },
  subtitle: {
    fontSize: 16,
    color: '#6B7280',
    textAlign: 'center',
    marginBottom: 32,
    lineHeight: 22,
    fontFamily: 'System',
  },
  button: {
    width: '100%',
    backgroundColor: '#00838F',
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 50,
    shadowColor: '#00838F',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
    fontFamily: 'System',
  },
  signInContainer: {
    marginTop: 24,
  },
  signInText: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
    fontFamily: 'System',
  },
  signInLink: {
    color: '#00838F',
    fontWeight: '600',
  },
});

export default Welcome;
