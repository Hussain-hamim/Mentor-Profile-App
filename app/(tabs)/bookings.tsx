import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Calendar, Clock, CircleCheck as CheckCircle, Plus } from 'lucide-react-native';
import { router } from 'expo-router';
import { useBooking } from '@/context/BookingContext';

export default function BookingsScreen() {
  const { completedBookings } = useBooking();

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Bookings</Text>
        <Text style={styles.headerSubtitle}>
          View your session history and upcoming appointments
        </Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {completedBookings.length > 0 ? (
          <View style={styles.bookingsContainer}>
            <Text style={styles.sectionTitle}>Recent Bookings</Text>
            {completedBookings.map((booking, index) => (
              <View key={index} style={styles.bookingCard}>
                <View style={styles.bookingHeader}>
                  <View style={styles.bookingInfo}>
                    <Text style={styles.bookingTitle}>
                      {booking.sessionTitle}
                    </Text>
                    <View style={styles.statusContainer}>
                      <CheckCircle size={16} color="#10b981" />
                      <Text style={styles.statusText}>
                        Confirmed
                      </Text>
                    </View>
                  </View>
                </View>
                
                <View style={styles.bookingMeta}>
                  <Calendar size={16} color="#6b7280" />
                  <Text style={styles.metaText}>
                    Booked on {new Date(booking.submittedAt).toLocaleDateString()}
                  </Text>
                </View>
                
                {booking.formData.preferredDate && (
                  <View style={styles.bookingMeta}>
                    <Clock size={16} color="#6b7280" />
                    <Text style={styles.metaText}>
                      Preferred: {booking.formData.preferredDate} at {booking.formData.preferredTime || 'Time TBD'}
                    </Text>
                  </View>
                )}
              </View>
            ))}
          </View>
        ) : (
          <View style={styles.emptyState}>
            <View style={styles.emptyIcon}>
              <Calendar size={32} color="#9ca3af" />
            </View>
            <Text style={styles.emptyTitle}>
              No Bookings Yet
            </Text>
            <Text style={styles.emptySubtitle}>
              You haven't booked any sessions yet. Start by exploring Alex's available sessions.
            </Text>
            <TouchableOpacity
              onPress={() => router.push('/')}
              style={styles.bookSessionButton}
            >
              <Plus size={20} color="white" />
              <Text style={styles.bookSessionButtonText}>Book a Session</Text>
            </TouchableOpacity>
          </View>
        )}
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
    paddingVertical: 24,
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 8,
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#6b7280',
  },
  bookingsContainer: {
    paddingHorizontal: 24,
    paddingVertical: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 16,
  },
  bookingCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#f3f4f6',
  },
  bookingHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  bookingInfo: {
    flex: 1,
  },
  bookingTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 4,
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusText: {
    color: '#059669',
    fontSize: 14,
    fontWeight: '500',
    marginLeft: 4,
  },
  bookingMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  metaText: {
    color: '#6b7280',
    fontSize: 14,
    marginLeft: 8,
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
    paddingVertical: 48,
  },
  emptyIcon: {
    backgroundColor: '#f3f4f6',
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 8,
    textAlign: 'center',
  },
  emptySubtitle: {
    fontSize: 16,
    color: '#6b7280',
    textAlign: 'center',
    marginBottom: 24,
    lineHeight: 24,
  },
  bookSessionButton: {
    backgroundColor: '#2563eb',
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 24,
    flexDirection: 'row',
    alignItems: 'center',
  },
  bookSessionButtonText: {
    color: '#ffffff',
    fontWeight: '600',
    marginLeft: 8,
  },
});