import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { Pressable } from 'react-native';

import { FormField } from './form-field';

import { useTheme } from '@/hooks/use-theme';

type PasswordFieldProps = {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  onBlur?: () => void;
  error?: string;
  placeholder?: string;
};

export function PasswordField({
  label,
  value,
  onChangeText,
  onBlur,
  error,
  placeholder,
}: PasswordFieldProps) {
  const theme = useTheme();
  const [visible, setVisible] = useState(false);

  return (
    <FormField
      label={label}
      icon="lock-closed-outline"
      placeholder={placeholder ?? 'Enter your password'}
      secureTextEntry={!visible}
      autoCapitalize="none"
      autoCorrect={false}
      value={value}
      onChangeText={onChangeText}
      onBlur={onBlur}
      error={error}
      rightElement={
        <Pressable
          onPress={() => setVisible((prev) => !prev)}
          hitSlop={10}
          accessibilityRole="button"
          accessibilityLabel={visible ? 'Hide password' : 'Show password'}>
          <Ionicons name={visible ? 'eye-off-outline' : 'eye-outline'} size={18} color={theme.icon} />
        </Pressable>
      }
    />
  );
}
