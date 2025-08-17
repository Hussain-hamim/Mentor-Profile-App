import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, Alert, StyleSheet } from 'react-native';
import * as DocumentPicker from 'expo-document-picker';
import * as ImagePicker from 'expo-image-picker';
import { ChevronDown, Upload, X, Check } from 'lucide-react-native';
import { FormField } from '@/data/sessionSchemas';

interface DynamicFormProps {
  fields: FormField[];
  onSubmit: (data: Record<string, any>) => void;
  isSubmitting: boolean;
}

export function DynamicForm({ fields, onSubmit, isSubmitting }: DynamicFormProps) {
  const [formData, setFormData] = useState<Record<string, any>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [openDropdowns, setOpenDropdowns] = useState<Record<string, boolean>>({});

  const updateField = (fieldId: string, value: any) => {
    setFormData(prev => ({ ...prev, [fieldId]: value }));
    if (errors[fieldId]) {
      setErrors(prev => ({ ...prev, [fieldId]: '' }));
    }
  };

  const validateField = (field: FormField, value: any): string => {
    if (field.required && (!value || (Array.isArray(value) && value.length === 0))) {
      return `${field.label} is required`;
    }

    if (field.validation && value) {
      const { min, max, pattern, message } = field.validation;
      
      if (field.type === 'number') {
        const numValue = Number(value);
        if (min !== undefined && numValue < min) {
          return message || `Minimum value is ${min}`;
        }
        if (max !== undefined && numValue > max) {
          return message || `Maximum value is ${max}`;
        }
      }

      if (pattern && typeof value === 'string') {
        const regex = new RegExp(pattern);
        if (!regex.test(value)) {
          return message || 'Invalid format';
        }
      }
    }

    return '';
  };

  const handleSubmit = () => {
    const newErrors: Record<string, string> = {};
    
    fields.forEach(field => {
      const error = validateField(field, formData[field.id]);
      if (error) {
        newErrors[field.id] = error;
      }
    });

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      onSubmit(formData);
    }
  };

  const handleFileUpload = async (fieldId: string) => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: '*/*',
        copyToCacheDirectory: true,
      });

      if (!result.canceled && result.assets?.[0]) {
        updateField(fieldId, {
          name: result.assets[0].name,
          uri: result.assets[0].uri,
          type: result.assets[0].mimeType,
        });
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to pick document');
    }
  };

  const handleImageUpload = async (fieldId: string) => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        quality: 0.8,
      });

      if (!result.canceled && result.assets?.[0]) {
        updateField(fieldId, {
          name: 'image.jpg',
          uri: result.assets[0].uri,
          type: 'image/jpeg',
        });
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to pick image');
    }
  };

  const toggleDropdown = (fieldId: string) => {
    setOpenDropdowns(prev => ({
      ...prev,
      [fieldId]: !prev[fieldId],
    }));
  };

  const renderField = (field: FormField) => {
    const value = formData[field.id];
    const error = errors[field.id];

    const inputStyle = [
      styles.baseInput,
      error ? styles.inputError : styles.inputNormal
    ];

    switch (field.type) {
      case 'text':
      case 'email':
      case 'phone':
      case 'number':
        return (
          <View key={field.id} style={styles.fieldContainer}>
            <Text style={styles.fieldLabel}>
              {field.label} {field.required && <Text style={styles.required}>*</Text>}
            </Text>
            <TextInput
              value={value || ''}
              onChangeText={(text) => updateField(field.id, field.type === 'number' ? Number(text) : text)}
              placeholder={field.placeholder}
              keyboardType={field.type === 'email' ? 'email-address' : field.type === 'phone' ? 'phone-pad' : field.type === 'number' ? 'numeric' : 'default'}
              style={inputStyle}
              placeholderTextColor="#9ca3af"
            />
            {error && <Text style={styles.errorText}>{error}</Text>}
          </View>
        );

      case 'textarea':
        return (
          <View key={field.id} style={styles.fieldContainer}>
            <Text style={styles.fieldLabel}>
              {field.label} {field.required && <Text style={styles.required}>*</Text>}
            </Text>
            <TextInput
              value={value || ''}
              onChangeText={(text) => updateField(field.id, text)}
              placeholder={field.placeholder}
              multiline
              numberOfLines={4}
              style={[...inputStyle, styles.textArea]}
              placeholderTextColor="#9ca3af"
            />
            {error && <Text style={styles.errorText}>{error}</Text>}
          </View>
        );

      case 'select':
        return (
          <View key={field.id} style={styles.fieldContainer}>
            <Text style={styles.fieldLabel}>
              {field.label} {field.required && <Text style={styles.required}>*</Text>}
            </Text>
            <TouchableOpacity
              onPress={() => toggleDropdown(field.id)}
              style={[...inputStyle, styles.selectButton]}
            >
              <Text style={value ? styles.selectText : styles.selectPlaceholder}>
                {value || `Select ${field.label.toLowerCase()}`}
              </Text>
              <ChevronDown size={20} color="#6b7280" />
            </TouchableOpacity>
            
            {openDropdowns[field.id] && (
              <View style={styles.dropdown}>
                {field.options?.map((option, index) => (
                  <TouchableOpacity
                    key={index}
                    onPress={() => {
                      updateField(field.id, option);
                      toggleDropdown(field.id);
                    }}
                    style={[
                      styles.dropdownItem,
                      index === field.options!.length - 1 && styles.dropdownItemLast
                    ]}
                  >
                    <Text style={styles.dropdownText}>{option}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}
            {error && <Text style={styles.errorText}>{error}</Text>}
          </View>
        );

      case 'multiselect':
        const selectedOptions = value || [];
        return (
          <View key={field.id} style={styles.fieldContainer}>
            <Text style={styles.fieldLabel}>
              {field.label} {field.required && <Text style={styles.required}>*</Text>}
            </Text>
            <View style={styles.selectedOptionsContainer}>
              {selectedOptions.map((option: string, index: number) => (
                <View key={index} style={styles.selectedOption}>
                  <Text style={styles.selectedOptionText}>{option}</Text>
                  <TouchableOpacity
                    onPress={() => {
                      const newSelection = selectedOptions.filter((item: string) => item !== option);
                      updateField(field.id, newSelection);
                    }}
                  >
                    <X size={14} color="#1d4ed8" />
                  </TouchableOpacity>
                </View>
              ))}
            </View>
            <TouchableOpacity
              onPress={() => toggleDropdown(field.id)}
              style={[...inputStyle, styles.selectButton]}
            >
              <Text style={styles.selectPlaceholder}>
                {selectedOptions.length > 0 ? `${selectedOptions.length} selected` : `Select ${field.label.toLowerCase()}`}
              </Text>
              <ChevronDown size={20} color="#6b7280" />
            </TouchableOpacity>
            
            {openDropdowns[field.id] && (
              <View style={styles.dropdown}>
                {field.options?.map((option, index) => {
                  const isSelected = selectedOptions.includes(option);
                  return (
                    <TouchableOpacity
                      key={index}
                      onPress={() => {
                        const newSelection = isSelected
                          ? selectedOptions.filter((item: string) => item !== option)
                          : [...selectedOptions, option];
                        updateField(field.id, newSelection);
                      }}
                      style={[
                        styles.dropdownItem,
                        styles.multiselectItem,
                        index === field.options!.length - 1 && styles.dropdownItemLast
                      ]}
                    >
                      <Text style={styles.dropdownText}>{option}</Text>
                      {isSelected && <Check size={18} color="#3b82f6" />}
                    </TouchableOpacity>
                  );
                })}
              </View>
            )}
            {error && <Text style={styles.errorText}>{error}</Text>}
          </View>
        );

      case 'date':
        return (
          <View key={field.id} style={styles.fieldContainer}>
            <Text style={styles.fieldLabel}>
              {field.label} {field.required && <Text style={styles.required}>*</Text>}
            </Text>
            <TextInput
              value={value || ''}
              onChangeText={(text) => updateField(field.id, text)}
              placeholder="YYYY-MM-DD"
              style={inputStyle}
              placeholderTextColor="#9ca3af"
            />
            {error && <Text style={styles.errorText}>{error}</Text>}
          </View>
        );

      case 'time':
        return (
          <View key={field.id} style={styles.fieldContainer}>
            <Text style={styles.fieldLabel}>
              {field.label} {field.required && <Text style={styles.required}>*</Text>}
            </Text>
            <TextInput
              value={value || ''}
              onChangeText={(text) => updateField(field.id, text)}
              placeholder="HH:MM"
              style={inputStyle}
              placeholderTextColor="#9ca3af"
            />
            {error && <Text style={styles.errorText}>{error}</Text>}
          </View>
        );

      case 'file':
        return (
          <View key={field.id} style={styles.fieldContainer}>
            <Text style={styles.fieldLabel}>
              {field.label} {field.required && <Text style={styles.required}>*</Text>}
            </Text>
            
            {value ? (
              <View style={styles.fileUploaded}>
                <View style={styles.fileUploadedContent}>
                  <View style={styles.fileInfo}>
                    <Text style={styles.fileName}>{value.name}</Text>
                    <Text style={styles.fileSuccess}>File uploaded successfully</Text>
                  </View>
                  <TouchableOpacity
                    onPress={() => updateField(field.id, null)}
                    style={styles.removeFile}
                  >
                    <X size={20} color="#059669" />
                  </TouchableOpacity>
                </View>
              </View>
            ) : (
              <View style={styles.fileUploadContainer}>
                <TouchableOpacity
                  onPress={() => handleFileUpload(field.id)}
                  style={styles.uploadButton}
                >
                  <Upload size={20} color="#6b7280" />
                  <Text style={styles.uploadButtonText}>Upload File</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => handleImageUpload(field.id)}
                  style={styles.uploadButton}
                >
                  <Upload size={20} color="#6b7280" />
                  <Text style={styles.uploadButtonText}>Upload Image</Text>
                </TouchableOpacity>
              </View>
            )}
            {error && <Text style={styles.errorText}>{error}</Text>}
          </View>
        );

      default:
        return null;
    }
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.formContainer}>
        {fields.map(renderField)}
        
        <TouchableOpacity
          onPress={handleSubmit}
          disabled={isSubmitting}
          style={[
            styles.submitButton,
            isSubmitting ? styles.submitButtonDisabled : styles.submitButtonActive
          ]}
        >
          <Text style={styles.submitButtonText}>
            {isSubmitting ? 'Confirming Booking...' : 'Confirm Booking'}
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  formContainer: {
    paddingHorizontal: 24,
    paddingVertical: 24,
  },
  fieldContainer: {
    marginBottom: 20,
  },
  fieldLabel: {
    fontSize: 16,
    fontWeight: '500',
    color: '#111827',
    marginBottom: 8,
  },
  required: {
    color: '#ef4444',
  },
  baseInput: {
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
  },
  inputNormal: {
    borderColor: '#d1d5db',
    backgroundColor: '#ffffff',
  },
  inputError: {
    borderColor: '#ef4444',
    backgroundColor: '#fef2f2',
  },
  textArea: {
    height: 96,
    textAlignVertical: 'top',
  },
  selectButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  selectText: {
    color: '#111827',
  },
  selectPlaceholder: {
    color: '#9ca3af',
  },
  dropdown: {
    marginTop: 8,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 12,
    overflow: 'hidden',
  },
  dropdownItem: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
  },
  dropdownItemLast: {
    borderBottomWidth: 0,
  },
  multiselectItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  dropdownText: {
    fontSize: 16,
    color: '#111827',
  },
  selectedOptionsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 8,
  },
  selectedOption: {
    backgroundColor: '#dbeafe',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 4,
    marginRight: 8,
    marginBottom: 8,
    flexDirection: 'row',
    alignItems: 'center',
  },
  selectedOptionText: {
    color: '#1d4ed8',
    fontSize: 14,
    marginRight: 4,
  },
  fileUploaded: {
    backgroundColor: '#ecfdf5',
    borderWidth: 1,
    borderColor: '#a7f3d0',
    borderRadius: 12,
    padding: 16,
  },
  fileUploadedContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  fileInfo: {
    flex: 1,
  },
  fileName: {
    color: '#047857',
    fontWeight: '500',
  },
  fileSuccess: {
    color: '#059669',
    fontSize: 14,
  },
  removeFile: {
    marginLeft: 8,
  },
  fileUploadContainer: {
    flexDirection: 'row',
    gap: 12,
  },
  uploadButton: {
    flex: 1,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  uploadButtonText: {
    color: '#374151',
    marginLeft: 8,
    fontWeight: '500',
  },
  submitButton: {
    marginTop: 24,
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 24,
  },
  submitButtonActive: {
    backgroundColor: '#2563eb',
  },
  submitButtonDisabled: {
    backgroundColor: '#d1d5db',
  },
  submitButtonText: {
    color: '#ffffff',
    textAlign: 'center',
    fontSize: 18,
    fontWeight: '600',
  },
  errorText: {
    color: '#ef4444',
    fontSize: 14,
    marginTop: 4,
  },
});