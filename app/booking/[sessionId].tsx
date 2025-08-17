import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft } from 'lucide-react-native';
import { sessionSchemas } from '@/data/sessionSchemas';
import { useBooking } from '@/context/BookingContext';
import { DynamicForm } from '@/components/DynamicForm';

export default function BookingScreen() {
  const { sessionId } = useLocalSearchParams<{ sessionId: string }>();
  const { setCurrentBooking } = useBooking();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const session = sessionSchemas.find(s => s.id === sessionId);

  if (!session) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.notFoundContainer}>
          <Text style={styles.notFoundTitle}>Session Not Found</Text>
          <Text style={styles.notFoundSubtitle}>
            The requested session could not be found.
          </Text>
          <TouchableOpacity
            onPress={() => router.back()}
            style={styles.backButton}
          >
            <Text style={styles.backButtonText}>Go Back</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  const handleFormSubmit = async (formData: Record<string, any>) => {
    setIsSubmitting(true);
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const bookingData = {
      sessionId: session.id,
      sessionTitle: session.title,
      formData,
      submittedAt: new Date().toISOString(),
    };

    setCurrentBooking(bookingData);
    setIsSubmitting(false);
    router.push('/confirmation');
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <TouchableOpacity
            onPress={() => router.back()}
            style={styles.backButtonHeader}
          >
            <ArrowLeft size={24} color="#374151" />
          </TouchableOpacity>
          <View style={styles.headerTitleContainer}>
            <Text style={styles.headerTitle}>Book Session</Text>
          </View>
        </View>
        
        <View style={styles.sessionPreview}>
          <View style={styles.sessionPreviewContent}>
            <Text style={styles.sessionEmoji}>{session.icon}</Text>
            <View style={styles.sessionPreviewDetails}>
              <Text style={styles.sessionPreviewTitle}>
                {session.title}
              </Text>
              <Text style={styles.sessionPreviewMeta}>
                {session.duration} • {session.price}
              </Text>
            </View>
          </View>
          <Text style={styles.sessionPreviewDescription}>
            {session.description}
          </Text>
        </View>
      </View>

      {/* Dynamic Form */}
      <DynamicForm
        fields={session.fields}
        onSubmit={handleFormSubmit}
        isSubmitting={isSubmitting}
      />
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
  notFoundSubtitle: {
    color: '#6b7280',
    textAlign: 'center',
    marginBottom: 24,
  },
  backButton: {
    backgroundColor: '#2563eb',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 12,
  },
  backButtonText: {
    color: '#ffffff',
    fontWeight: '600',
  },
  header: {
    backgroundColor: '#ffffff',
    paddingHorizontal: 24,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
  },
  headerTop: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  backButtonHeader: {
    marginRight: 16,
    padding: 8,
    marginLeft: -8,
  },
  headerTitleContainer: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#111827',
  },
  sessionPreview: {
    backgroundColor: '#eff6ff',
    borderRadius: 12,
    padding: 16,
  },
  sessionPreviewContent: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  sessionEmoji: {
    fontSize: 24,
    marginRight: 12,
  },
  sessionPreviewDetails: {
    flex: 1,
  },
  sessionPreviewTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111827',
  },
  sessionPreviewMeta: {
    fontSize: 14,
    color: '#6b7280',
  },
  sessionPreviewDescription: {
    fontSize: 14,
    color: '#374151',
    lineHeight: 20,
  },
});