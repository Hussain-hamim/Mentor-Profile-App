import React from 'react';
import { View, Text, ScrollView, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Star, Clock, Users, MessageCircle } from 'lucide-react-native';
import { mentorData } from '@/data/mentorData';
import { sessionSchemas } from '@/data/sessionSchemas';

export default function ProfileScreen() {
  const handleSessionPress = (sessionId: string) => {
    router.push(`/booking/${sessionId}`);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header Section */}
        <View style={styles.header}>
          <View style={styles.profileSection}>
            <Image
              source={{ uri: mentorData.profileImage }}
              style={styles.profileImage}
              resizeMode="cover"
            />
            <View style={styles.profileInfo}>
              <Text style={styles.name}>
                {mentorData.name}
              </Text>
              <Text style={styles.title}>
                {mentorData.title}
              </Text>
              <Text style={styles.company}>
                {mentorData.company} • {mentorData.experience}
              </Text>
            </View>
          </View>

          {/* Stats Row */}
          <View style={styles.statsContainer}>
            <View style={styles.statItem}>
              <View style={styles.statRow}>
                <Star size={16} color="#f59e0b" />
                <Text style={styles.statValue}>
                  {mentorData.stats.rating}
                </Text>
              </View>
              <Text style={styles.statLabel}>Rating</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>
                {mentorData.stats.sessionsCompleted}
              </Text>
              <Text style={styles.statLabel}>Sessions</Text>
            </View>
            <View style={styles.statItem}>
              <View style={styles.statRow}>
                <MessageCircle size={16} color="#10b981" />
                <Text style={styles.statValueSmall}>
                  {mentorData.stats.responseTime}
                </Text>
              </View>
              <Text style={styles.statLabel}>Response</Text>
            </View>
          </View>
        </View>

        {/* About Section */}
        <View style={styles.aboutSection}>
          <Text style={styles.sectionTitle}>About</Text>
          <Text style={styles.bioText}>
            {mentorData.bio}
          </Text>
          
          <Text style={styles.expertiseTitle}>Expertise</Text>
          <View style={styles.expertiseContainer}>
            {mentorData.expertise.map((skill, index) => (
              <View key={index} style={styles.expertiseTag}>
                <Text style={styles.expertiseText}>{skill}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Sessions Section */}
        <View style={styles.sessionsSection}>
          <Text style={styles.sectionTitle}>Available Sessions</Text>
          {sessionSchemas.map((session) => (
            <TouchableOpacity
              key={session.id}
              onPress={() => handleSessionPress(session.id)}
              style={styles.sessionCard}
              activeOpacity={0.7}
            >
              <View style={styles.sessionContent}>
                <View style={styles.sessionIcon}>
                  <Text style={styles.sessionEmoji}>{session.icon}</Text>
                </View>
                <View style={styles.sessionDetails}>
                  <Text style={styles.sessionTitle}>
                    {session.title}
                  </Text>
                  <Text style={styles.sessionDescription}>
                    {session.description}
                  </Text>
                  <View style={styles.sessionMeta}>
                    <View style={styles.durationContainer}>
                      <Clock size={14} color="#6b7280" />
                      <Text style={styles.durationText}>
                        {session.duration}
                      </Text>
                    </View>
                    <Text style={styles.sessionPrice}>
                      {session.price}
                    </Text>
                  </View>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Achievements Section */}
        <View style={styles.achievementsSection}>
          <Text style={styles.sectionTitle}>Achievements</Text>
          {mentorData.achievements.map((achievement, index) => (
            <View key={index} style={styles.achievementItem}>
              <View style={styles.achievementBullet} />
              <Text style={styles.achievementText}>{achievement}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  header: {
    backgroundColor: '#ffffff',
    paddingHorizontal: 24,
    paddingVertical: 32,
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
  },
  profileSection: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  profileImage: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginRight: 16,
  },
  profileInfo: {
    flex: 1,
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 4,
  },
  title: {
    fontSize: 16,
    color: '#6b7280',
    marginBottom: 4,
  },
  company: {
    fontSize: 14,
    color: '#2563eb',
    fontWeight: '500',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#f9fafb',
    borderRadius: 12,
    padding: 16,
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  statValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111827',
    marginLeft: 4,
  },
  statValueSmall: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#111827',
    marginLeft: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#6b7280',
  },
  aboutSection: {
    backgroundColor: '#ffffff',
    paddingHorizontal: 24,
    paddingVertical: 24,
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 12,
  },
  bioText: {
    fontSize: 16,
    color: '#374151',
    lineHeight: 24,
    marginBottom: 16,
  },
  expertiseTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 8,
  },
  expertiseContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  expertiseTag: {
    backgroundColor: '#eff6ff',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 20,
    marginRight: 8,
    marginBottom: 8,
  },
  expertiseText: {
    fontSize: 14,
    color: '#1d4ed8',
    fontWeight: '500',
  },
  sessionsSection: {
    paddingHorizontal: 24,
    paddingVertical: 24,
  },
  sessionCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#f3f4f6',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  sessionContent: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  sessionIcon: {
    backgroundColor: '#eff6ff',
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  sessionEmoji: {
    fontSize: 20,
  },
  sessionDetails: {
    flex: 1,
  },
  sessionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 4,
  },
  sessionDescription: {
    fontSize: 14,
    color: '#6b7280',
    marginBottom: 12,
    lineHeight: 20,
  },
  sessionMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  durationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  durationText: {
    fontSize: 14,
    color: '#6b7280',
    marginLeft: 4,
  },
  sessionPrice: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2563eb',
  },
  achievementsSection: {
    backgroundColor: '#ffffff',
    marginHorizontal: 24,
    borderRadius: 12,
    padding: 20,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: '#f3f4f6',
  },
  achievementItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  achievementBullet: {
    width: 8,
    height: 8,
    backgroundColor: '#10b981',
    borderRadius: 4,
    marginRight: 12,
  },
  achievementText: {
    fontSize: 14,
    color: '#374151',
    flex: 1,
  },
});