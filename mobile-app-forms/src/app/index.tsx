import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { Alert, KeyboardAvoidingView, Platform, ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ChipSelect } from '@/components/chip-select';
import { FormField } from '@/components/form-field';
import { PrimaryButton } from '@/components/primary-button';
import { ScreenHeader } from '@/components/screen-header';
import { ThemedView } from '@/components/themed-view';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import {
  departmentOptions,
  employeeSchema,
  EmployeeFormValues,
} from '@/validation/employee-schema';

const defaultValues: EmployeeFormValues = {
  fullName: '',
  email: '',
  phone: '',
  jobTitle: '',
  department: '',
  postalCode: '',
  startDate: '',
};

export default function EmployeeFormScreen() {
  const theme = useTheme();
  const [submitting, setSubmitting] = useState(false);

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors, isValid },
  } = useForm<EmployeeFormValues>({
    resolver: zodResolver(employeeSchema),
    defaultValues,
    mode: 'onBlur', // validate as the user leaves a field, for responsive feedback
    reValidateMode: 'onChange', // then keep re-checking as they fix it
  });

  const onSubmit = async (values: EmployeeFormValues) => {
    setSubmitting(true);
    // Simulate an API call — swap for a real request in production.
    await new Promise((resolve) => setTimeout(resolve, 700));
    setSubmitting(false);

    Alert.alert(
      'Employee record saved',
      `${values.fullName} (${values.jobTitle}) has been added to ${values.department}.`,
      [{ text: 'OK', onPress: () => reset(defaultValues) }]
    );
  };

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        <KeyboardAvoidingView
          style={styles.flex}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
          <ScrollView
            style={{ backgroundColor: theme.background }}
            contentContainerStyle={styles.scrollContent}
            keyboardShouldPersistTaps="handled">
            <ScreenHeader
              title="Employee Information"
              subtitle="Add a new employee record to the system."
            />

            <Controller
              control={control}
              name="fullName"
              render={({ field: { onChange, onBlur, value } }) => (
                <FormField
                  label="Full Name"
                  icon="person-outline"
                  placeholder="Jordan Lee"
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  error={errors.fullName?.message}
                />
              )}
            />

            <Controller
              control={control}
              name="email"
              render={({ field: { onChange, onBlur, value } }) => (
                <FormField
                  label="Email"
                  icon="mail-outline"
                  placeholder="jordan.lee@company.com"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoCorrect={false}
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  error={errors.email?.message}
                />
              )}
            />

            <Controller
              control={control}
              name="phone"
              render={({ field: { onChange, onBlur, value } }) => (
                <FormField
                  label="Phone Number"
                  icon="call-outline"
                  placeholder="(403) 555-1234"
                  keyboardType="phone-pad"
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  error={errors.phone?.message}
                />
              )}
            />

            <Controller
              control={control}
              name="jobTitle"
              render={({ field: { onChange, onBlur, value } }) => (
                <FormField
                  label="Job Title"
                  icon="briefcase-outline"
                  placeholder="Software Developer"
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  error={errors.jobTitle?.message}
                />
              )}
            />

            <Controller
              control={control}
              name="department"
              render={({ field: { onChange, value } }) => (
                <ChipSelect
                  label="Department"
                  options={departmentOptions}
                  value={value}
                  onChange={onChange}
                  error={errors.department?.message}
                />
              )}
            />

            <Controller
              control={control}
              name="postalCode"
              render={({ field: { onChange, onBlur, value } }) => (
                <FormField
                  label="Postal Code"
                  icon="location-outline"
                  placeholder="T2N 1N4"
                  autoCapitalize="characters"
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  error={errors.postalCode?.message}
                />
              )}
            />

            <Controller
              control={control}
              name="startDate"
              render={({ field: { onChange, onBlur, value } }) => (
                <FormField
                  label="Start Date"
                  icon="calendar-outline"
                  placeholder="2026-08-01"
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  error={errors.startDate?.message}
                />
              )}
            />

            <PrimaryButton
              label="Save Employee"
              onPress={handleSubmit(onSubmit)}
              disabled={!isValid}
              loading={submitting}
            />
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  flex: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
    alignSelf: 'center',
    width: '100%',
    maxWidth: MaxContentWidth,
  },
  scrollContent: {
    padding: Spacing.four,
    paddingBottom: BottomTabInset + Spacing.five,
  },
});
