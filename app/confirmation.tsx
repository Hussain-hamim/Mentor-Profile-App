import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CircleCheck as CheckCircle, Calendar, Clock, User, Mail, Phone, FileText } from 'lucide-react-native';
import { useBooking } from '@/context/BookingContext';

export default function ConfirmationScreen() {
  const { currentBooking, addCompletedBooking } = useBooking();

  if (!currentBooking) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.notFoundContainer}>
          <Text style={styles.notFoundTitle}>No Booking Found</Text>
          <TouchableOpacity
            onPress={() => router.push('/')}
            style={styles.homeButton}
          >
            <Text style={styles.homeButtonText}>Go Home</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  const handleFinish = () => {
    addCompletedBooking(currentBooking);
    router.push('/');
  };

  const getFieldIcon = (fieldType: string) => {
    switch (fieldType) {
      case 'email': return <Mail size={16} color="#6b7280" />;
      case 'phone': return <Phone size={16} color="#6b7280" />;
      case 'date': return <Calendar size={16} color="#6b7280" />;
      case 'time': return <Clock size={16} color="#6b7280" />;
      case 'file': return <FileText size={16} color="#6b7280" />;
      default: return <User size={16} color="#6b7280" />;
    }
  };

  const formatFieldValue = (value: any, fieldType: string): string => {
    if (Array.isArray(value)) {
      return value.join(', ');
    }
    if (fieldType === 'file' && value?.name) {
      return `📎 ${value.name}`;
    }
    return String(value || 'Not provided');
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Success Header */}
        <View style={styles.successHeader}>
          <View style={styles.successIcon}>
            <CheckCircle size={40} color="#10b981" />
          </View>
          <Text style={styles.successTitle}>
            Booking Confirmed!
          </Text>
          <Text style={styles.successSubtitle}>
            Your {currentBooking.sessionTitle.toLowerCase()} session has been successfully booked.
            You'll receive a confirmation email shortly.
          </Text>
        </View>

        {/* Session Details */}
        <View style={styles.detailsCard}>
          <Text style={styles.cardTitle}>Session Details</Text>
          <View style={styles.sessionDetailsContainer}>
            <Text style={styles.sessionDetailsTitle}>
              {currentBooking.sessionTitle}
            </Text>
            <Text style={styles.sessionDetailsSubtitle}>
              Submitted on {new Date(currentBooking.submittedAt).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
              })}
            </Text>
          </View>
        </View>

        {/* Form Responses */}
        <View style={styles.responsesCard}>
          <Text style={styles.cardTitle}>Your Information</Text>
          {Object.entries(currentBooking.formData).map(([fieldId, value]) => {
            if (!value || (Array.isArray(value) && value.length === 0)) return null;
            
            // Convert camelCase to readable labels
            const label = fieldId
              .replace(/([A-Z])/g, ' $1')
              .replace(/^./, str => str.toUpperCase())
              .trim();

            return (
              <View key={fieldId} style={styles.responseItem}>
                <View style={styles.responseHeader}>
                  {getFieldIcon('text')}
                  <Text style={styles.responseLabel}>
                    {label}
                  </Text>
                </View>
                <Text style={styles.responseValue}>
                  {formatFieldValue(value, 'text')}
                </Text>
              </View>
            );
          })}
        </View>

        {/* Next Steps */}
        <View style={styles.nextStepsCard}>
          <Text style={styles.cardTitle}>Next Steps</Text>
          <View style={styles.stepItem}>
            <View style={styles.stepNumber}>
              <Text style={styles.stepNumberText}>1</Text>
            </View>
            <Text style={styles.stepText}>
              You'll receive a confirmation email with session details
            </Text>
          </View>
          <View style={styles.stepItem}>
            <View style={styles.stepNumber}>
              <Text style={styles.stepNumberText}>2</Text>
            </View>
            <Text style={styles.stepText}>
              Alex will reach out within 24 hours to confirm timing
            </Text>
          </View>
          <View style={styles.stepItem}>
            <View style={styles.stepNumber}>
              <Text style={styles.stepNumberText}>3</Text>
            </View>
            <Text style={styles.stepText}>
              You'll receive a calendar invite with Zoom meeting details
            </Text>
          </View>
        </View>
      </ScrollView>

      {/* Action Buttons */}
      <View style={styles.actionButtons}>
        <TouchableOpacity
          onPress={handleFinish}
          style={styles.doneButton}
        >
          <Text style={styles.doneButtonText}>
            Done
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => router.push('/')}
          style={styles.bookAnotherButton}
        >
          <Text style={styles.bookAnotherButtonText}>
            Book Another Session
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  notFoundContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  notFoundTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 8,
  },
  homeButton: {
    backgroundColor: '#2563eb',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 12,
  },
  homeButtonText: {
    color: '#ffffff',
    fontWeight: '600',
  },
  successHeader: {
    backgroundColor: '#ffffff',
    paddingHorizontal: 24,
    paddingVertical: 32,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
  },
  successIcon: {
    backgroundColor: '#d1fae5',
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  successTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 8,
    textAlign: 'center',
  },
  successSubtitle: {
    fontSize: 16,
    color: '#6b7280',
    textAlign: 'center',
    lineHeight: 24,
  },
  detailsCard: {
    backgroundColor: '#ffffff',
    marginHorizontal: 24,
    marginTop: 24,
    borderRadius: 12,
    padding: 20,
    borderWidth: 1,
    borderColor: '#f3f4f6',
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 16,
  },
  sessionDetailsContainer: {
    backgroundColor: '#eff6ff',
    borderRadius: 12,
    padding: 16,
  },
  sessionDetailsTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1e3a8a',
    marginBottom: 4,
  },
  sessionDetailsSubtitle: {
    fontSize: 14,
    color: '#1d4ed8',
  },
  responsesCard: {
    backgroundColor: '#ffffff',
    marginHorizontal: 24,
    marginTop: 16,
    borderRadius: 12,
    padding: 20,
    borderWidth: 1,
    borderColor: '#f3f4f6',
  },
  responseItem: {
    marginBottom: 16,
  },
  responseHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  responseLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: '#374151',
    marginLeft: 8,
  },
  responseValue: {
    fontSize: 16,
    color: '#111827',
    backgroundColor: '#f9fafb',
    borderRadius: 8,
    padding: 12,
  },
  nextStepsCard: {
    backgroundColor: '#ffffff',
    marginHorizontal: 24,
    marginTop: 16,
    borderRadius: 12,
    padding: 20,
    borderWidth: 1,
    borderColor: '#f3f4f6',
    marginBottom: 24,
  },
  stepItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  stepNumber: {
    backgroundColor: '#dbeafe',
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
    marginTop: 2,
  },
  stepNumberText: {
    color: '#1d4ed8',
    fontSize: 12,
    fontWeight: 'bold',
  },
  stepText: {
    fontSize: 14,
    color: '#374151',
    flex: 1,
  },
  actionButtons: {
    backgroundColor: '#ffffff',
    paddingHorizontal: 24,
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: '#f3f4f6',
  },
  doneButton: {
    backgroundColor: '#2563eb',
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 24,
    marginBottom: 12,
  },
  doneButtonText: {
    color: '#ffffff',
    textAlign: 'center',
    fontSize: 18,
    fontWeight: '600',
  },
  bookAnotherButton: {
    backgroundColor: '#f3f4f6',
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 24,
  },
  bookAnotherButtonText: {
    color: '#374151',
    textAlign: 'center',
    fontSize: 16,
    fontWeight: '500',
  },
});