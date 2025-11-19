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

const MedicalRecords = () => {
  const uploadedReports = [
    {
      id: 1,
      title: 'Complete Blood C...',
      type: 'PDF',
      size: '2.1 MB',
      date: '08/15/2023',
      image:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuD7P1gKSuOKpEgSiAQqr1hdfN7KVuph-coWw8tSnkTFXiVc4mkGH481xpgKba88V3pU3nYNUk6lU7cDICa4oBwWo9gkkL3lZZN8EuaHvpHaW8pWgwqT7t6uIl3b4t2GHnwROvIioMOeV3y4LR_hId7OaEGqv0VOVFIPpX6m-CbRyVdcniwU0Fj9XNx2jgJp1IJut3jbvrOKks0_z2EFhVO_zUiqlouSuMRvPNGlFWbT4PuswD517KGb1nlIZ4wOKVx9P2-SC6iIYQ',
      hasImage: true,
    },
    {
      id: 2,
      title: 'Chest X-Ray',
      type: 'IMG',
      size: '4.8 MB',
      date: '07/22/2023',
      image:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuBO0dlG9d2YtRAz9OxaQlcpqmGO0z7xvcHisuLE1v88UGtK1fd5OKWzK3lO77hCL2iBFl5LCztZvaZbP6BhEUnaEl5vup0nRkBje5FoqI9H9n9buyX2-ljwzphyo1EMKOYwxaQTeaFvTWg3D3IxIiPlqTccFhZM99Ey8VxkoN-kscTuSY0pv6F_3t5rgqAXMhDo0q21D5jX4zZiTBUG7BE80zGOrpSRFLwkWPw9V3s37dvQp6w-dyKHNTQJ2Q7qmVvMakOxI90FTw',
      hasImage: true,
    },
    {
      id: 3,
      title: 'Lipid Panel Results',
      type: 'PDF',
      size: '1.8 MB',
      date: '06/05/2023',
      hasImage: false,
    },
    {
      id: 4,
      title: 'Brain MRI Scan',
      type: 'DICOM',
      size: '15.2 MB',
      date: '05/18/2023',
      image:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuD8U3pvqxCzUcDAA1J4Dt_62yp2vtk2AHqxVxx7MaRrpsRZ3eNXjir2MTZiBYTGK-9R2Ih_RWv7yEr0A-RvcxBQrSduJ0tPWJ2HdoLQdaxGIEfCN1BqAUnIvieMAUDocWciuvY468A2rC3teBjp0uA0yLR0FmK0DJBo49eP4oe81MoyMQsBexWjFMpRTKJ4l3u7JvwVI8c82p9coOSTpq7WXE0ZCuqVZwFSONVSl1MlAtVz6NeZESj3Yuh0AE9jB8YQiS6Hh303dw',
      hasImage: true,
    },
  ];

  const keyInformation = [
    {
      id: 1,
      title: 'Hypertension',
      description: 'Diagnosed on Jan 15, 2023',
      icon: 'water-outline',
      iconColor: '#EF4444',
      backgroundColor: '#FEE2E2',
    },
    {
      id: 2,
      title: 'Lisinopril 10mg',
      description: 'Prescribed on Jan 15, 2023',
      icon: 'pill',
      iconColor: '#3B82F6',
      backgroundColor: '#DBEAFE',
    },
  ];

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F8FAFC" />

      <View style={styles.header}>
        <TouchableOpacity style={styles.headerButton}>
          <Icon name="arrow-left" size={24} color="#1E293B" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Medical Records</Text>
        <TouchableOpacity style={styles.headerButton}>
          <Icon name="dots-vertical" size={24} color="#1E293B" />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Uploaded Reports</Text>
            <TouchableOpacity style={styles.filterButton}>
              <Icon name="filter-variant" size={20} color="#3B82F6" />
            </TouchableOpacity>
          </View>

          <View style={styles.reportsGrid}>
            {uploadedReports.map(report => (
              <TouchableOpacity key={report.id} style={styles.reportCard}>
                <View style={styles.reportImageContainer}>
                  {report.hasImage ? (
                    <Image
                      source={{ uri: report.image }}
                      style={styles.reportImage}
                    />
                  ) : (
                    <View style={styles.reportPlaceholder}>
                      <Icon
                        name="file-document-outline"
                        size={48}
                        color="#64748B"
                      />
                    </View>
                  )}
                  <View style={styles.imageOverlay} />
                  <View style={styles.dateBadge}>
                    <Text style={styles.dateText}>{report.date}</Text>
                  </View>
                </View>

                <View style={styles.reportInfo}>
                  <Text style={styles.reportTitle} numberOfLines={1}>
                    {report.title}
                  </Text>
                  <Text style={styles.reportDetails}>
                    {report.type} - {report.size}
                  </Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Key Information</Text>

          <View style={styles.keyInfoList}>
            {keyInformation.map(item => (
              <View key={item.id} style={styles.keyInfoCard}>
                <View
                  style={[
                    styles.keyInfoIcon,
                    { backgroundColor: item.backgroundColor },
                  ]}
                >
                  <Icon name={item.icon} size={20} color={item.iconColor} />
                </View>
                <View style={styles.keyInfoContent}>
                  <Text style={styles.keyInfoTitle}>{item.title}</Text>
                  <Text style={styles.keyInfoDescription}>
                    {item.description}
                  </Text>
                </View>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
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
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#F8FAFC',
  },
  headerButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1E293B',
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
    color: '#1E293B',
  },
  filterButton: {
    padding: 4,
  },
  reportsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  reportCard: {
    width: (width - 56) / 2,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  reportImageContainer: {
    height: 112,
    position: 'relative',
  },
  reportImage: {
    width: '100%',
    height: '100%',
  },
  reportPlaceholder: {
    width: '100%',
    height: '100%',
    backgroundColor: '#1E293B',
    justifyContent: 'center',
    alignItems: 'center',
  },
  imageOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '40%',
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
  },
  dateBadge: {
    position: 'absolute',
    bottom: 8,
    left: 8,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  dateText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#FFFFFF',
  },
  reportInfo: {
    padding: 12,
  },
  reportTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1E293B',
    marginBottom: 4,
  },
  reportDetails: {
    fontSize: 12,
    color: '#64748B',
  },
  keyInfoList: {
    gap: 12,
  },
  keyInfoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  keyInfoIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  keyInfoContent: {
    flex: 1,
  },
  keyInfoTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1E293B',
    marginBottom: 2,
  },
  keyInfoDescription: {
    fontSize: 14,
    color: '#64748B',
  },
});

export default MedicalRecords;
