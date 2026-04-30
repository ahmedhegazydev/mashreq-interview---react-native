import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import Button from '../atoms/Button';
import InputField from '../atoms/InputField';
import ScreenShell from '../components/ScreenShell';
import { ButtonVariants } from '../types';
import { colors, radii } from '../theme';

const AuthModes = {
  signIn: 'signIn',
  signUp: 'signUp',
};

const initialValues = {
  fullName: '',
  email: '',
  password: '',
  confirmPassword: '',
};

const modeConfig = {
  [AuthModes.signIn]: {
    title: 'Sign In',
    submitLabel: 'Sign In',
    successTitle: 'Login successful',
    successBody:
      'Your credentials passed validation and the login flow completed successfully.',
    fields: [
      {
        key: 'email',
        label: 'Email address',
        placeholder: 'mashreq@example.com',
        keyboardType: 'email-address',
      },
      {
        key: 'password',
        label: 'Password',
        placeholder: 'At least 6 characters',
        secureTextEntry: true,
      },
    ],
  },
  [AuthModes.signUp]: {
    title: 'Sign Up',
    submitLabel: 'Create Account',
    successTitle: 'Account created',
    successBody:
      'The shared form components and validations worked correctly for the sign-up flow too.',
    fields: [
      {
        key: 'fullName',
        label: 'Full name',
        placeholder: 'Mashreq Candidate',
        autoCapitalize: 'words',
      },
      {
        key: 'email',
        label: 'Email address',
        placeholder: 'mashreq@example.com',
        keyboardType: 'email-address',
      },
      {
        key: 'password',
        label: 'Password',
        placeholder: 'At least 6 characters',
        secureTextEntry: true,
      },
      {
        key: 'confirmPassword',
        label: 'Confirm password',
        placeholder: 'Repeat your password',
        secureTextEntry: true,
      },
    ],
  },
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const validateField = (mode, fieldKey, values) => {
  const value = values[fieldKey]?.trim?.() ?? values[fieldKey];

  switch (fieldKey) {
    case 'fullName':
      if (!value) {
        return 'Full name is required.';
      }

      if (value.length < 2) {
        return 'Full name should have at least 2 characters.';
      }

      return '';
    case 'email':
      if (!value) {
        return 'Email is required.';
      }

      if (!emailPattern.test(value)) {
        return 'Enter a valid email address.';
      }

      return '';
    case 'password':
      if (!values.password) {
        return 'Password is required.';
      }

      if (values.password.length < 6) {
        return 'Password must be at least 6 characters.';
      }

      return '';
    case 'confirmPassword':
      if (mode !== AuthModes.signUp) {
        return '';
      }

      if (!values.confirmPassword) {
        return 'Please confirm your password.';
      }

      if (values.confirmPassword !== values.password) {
        return 'Passwords do not match.';
      }

      return '';
    default:
      return '';
  }
};

const buildErrors = (mode, values) => {
  const nextErrors = {};

  modeConfig[mode].fields.forEach((field) => {
    const error = validateField(mode, field.key, values);

    if (error) {
      nextErrors[field.key] = error;
    }
  });

  return nextErrors;
};

const AuthPracticeScreen = ({ onBack }) => {
  const [mode, setMode] = useState(AuthModes.signIn);
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [submittedUser, setSubmittedUser] = useState(null);

  const config = modeConfig[mode];

  const switchMode = (nextMode) => {
    setMode(nextMode);
    setValues(initialValues);
    setErrors({});
    setSubmittedUser(null);
  };

  const handleChange = (fieldKey, nextValue) => {
    const nextValues = {
      ...values,
      [fieldKey]: nextValue,
    };

    setValues(nextValues);

    if (Object.keys(errors).length > 0) {
      setErrors(buildErrors(mode, nextValues));
    }
  };

  const handleSubmit = () => {
    const nextErrors = buildErrors(mode, values);

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setSubmittedUser(null);
      return;
    }

    setSubmittedUser({
      fullName: values.fullName.trim(),
      email: values.email.trim(),
    });
  };

  const resetCurrentMode = () => {
    setValues(initialValues);
    setErrors({});
    setSubmittedUser(null);
  };

  return (
    <ScreenShell
      onBack={onBack}
      subtitle="Reusable SignIn and SignUp forms with validation and a success state."
      title="Mashreq Auth Assignment">
      <View style={styles.segmentRow}>
        {[AuthModes.signIn, AuthModes.signUp].map((segment) => {
          const selected = segment === mode;

          return (
            <Pressable
              key={segment}
              onPress={() => {
                switchMode(segment);
              }}
              style={({ pressed }) => [
                styles.segmentButton,
                selected ? styles.segmentButtonSelected : null,
                pressed && !selected ? styles.segmentButtonPressed : null,
              ]}>
              <Text
                style={[
                  styles.segmentLabel,
                  selected ? styles.segmentLabelSelected : null,
                ]}>
                {segment === AuthModes.signIn ? 'Sign In' : 'Sign Up'}
              </Text>
            </Pressable>
          );
        })}
      </View>

      <View style={styles.tipCard}>
        <Text style={styles.tipTitle}>{config.title}</Text>
        <Text style={styles.tipBody}>
          Keep the form logic shared where possible so both screens stay neat,
          readable, and easy to explain in an interview.
        </Text>
      </View>

      {submittedUser ? (
        <View style={styles.successCard}>
          <Text style={styles.successTitle}>{config.successTitle}</Text>
          <Text style={styles.successBody}>{config.successBody}</Text>
          <Text style={styles.successSummary}>
            User: {submittedUser.fullName || 'Candidate'} / {submittedUser.email}
          </Text>
          <View style={styles.successActions}>
            <Button
              onPress={resetCurrentMode}
              text="Try again"
              variant={ButtonVariants.secondary}
            />
          </View>
          <View style={styles.secondaryAction}>
            <Button
              onPress={() => {
                switchMode(
                  mode === AuthModes.signIn
                    ? AuthModes.signUp
                    : AuthModes.signIn
                );
              }}
              text={
                mode === AuthModes.signIn
                  ? 'Go to Sign Up'
                  : 'Go to Sign In'
              }
              variant={ButtonVariants.link}
            />
          </View>
        </View>
      ) : (
        <View style={styles.formCard}>
          {config.fields.map((field) => (
            <InputField
              accessibilityLabel={field.label}
              autoCapitalize={field.autoCapitalize}
              error={errors[field.key]}
              key={field.key}
              keyboardType={field.keyboardType}
              label={field.label}
              onChangeText={(text) => {
                handleChange(field.key, text);
              }}
              placeholder={field.placeholder}
              secureTextEntry={field.secureTextEntry}
              value={values[field.key]}
            />
          ))}

          <View style={styles.submitButton}>
            <Button onPress={handleSubmit} text={config.submitLabel} />
          </View>
        </View>
      )}
    </ScreenShell>
  );
};

const styles = StyleSheet.create({
  segmentRow: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: radii.pill,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 4,
  },
  segmentButton: {
    flex: 1,
    borderRadius: radii.pill,
    paddingVertical: 12,
    alignItems: 'center',
  },
  segmentButtonSelected: {
    backgroundColor: colors.primary,
  },
  segmentButtonPressed: {
    backgroundColor: colors.surfaceSoft,
  },
  segmentLabel: {
    color: colors.textMuted,
    fontSize: 14,
    fontWeight: '800',
  },
  segmentLabelSelected: {
    color: '#FFFFFF',
  },
  tipCard: {
    marginTop: 18,
    borderRadius: radii.lg,
    backgroundColor: colors.surfaceSoft,
    padding: 18,
    borderWidth: 1,
    borderColor: colors.border,
  },
  tipTitle: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '800',
  },
  tipBody: {
    marginTop: 8,
    color: colors.textMuted,
    fontSize: 14,
    lineHeight: 22,
  },
  formCard: {
    marginTop: 18,
    borderRadius: radii.lg,
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderWidth: 1,
    borderColor: colors.border,
  },
  submitButton: {
    marginTop: 8,
  },
  successCard: {
    marginTop: 18,
    borderRadius: radii.lg,
    backgroundColor: '#FFFFFF',
    padding: 22,
    borderWidth: 1,
    borderColor: colors.border,
  },
  successTitle: {
    color: colors.success,
    fontSize: 24,
    fontWeight: '900',
  },
  successBody: {
    marginTop: 10,
    color: colors.textMuted,
    fontSize: 15,
    lineHeight: 22,
  },
  successSummary: {
    marginTop: 12,
    color: colors.text,
    fontSize: 15,
    fontWeight: '700',
  },
  successActions: {
    marginTop: 18,
  },
  secondaryAction: {
    marginTop: 8,
  },
});

export default AuthPracticeScreen;
