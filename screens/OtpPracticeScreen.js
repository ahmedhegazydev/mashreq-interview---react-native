import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import Button from '../atoms/Button';
import InputField from '../atoms/InputField';
import ScreenShell from '../components/ScreenShell';
import { ButtonVariants } from '../types';
import { colors, radii } from '../theme';

const INITIAL_SECONDS = 60;

const formatSeconds = (totalSeconds) => {
  const minutes = String(Math.floor(totalSeconds / 60)).padStart(2, '0');
  const seconds = String(totalSeconds % 60).padStart(2, '0');
  return `${minutes}:${seconds}`;
};

const OtpPracticeScreen = ({ onBack }) => {
  const [otp, setOtp] = useState('');
  const [secondsRemaining, setSecondsRemaining] = useState(INITIAL_SECONDS);
  const [statusMessage, setStatusMessage] = useState(
    'A 6-digit OTP has been sent to the registered mobile number.'
  );

  useEffect(() => {
    if (secondsRemaining === 0) {
      return undefined;
    }

    const intervalId = setInterval(() => {
      setSecondsRemaining((current) => {
        if (current <= 1) {
          return 0;
        }

        return current - 1;
      });
    }, 1000);

    return () => {
      clearInterval(intervalId);
    };
  }, [secondsRemaining]);

  const normalizedOtp = otp.replace(/[^0-9]/g, '').slice(0, 6);
  const canSubmit = normalizedOtp.length === 6;
  const canResend = secondsRemaining === 0;

  const handleOtpChange = (nextValue) => {
    setOtp(nextValue.replace(/[^0-9]/g, '').slice(0, 6));
  };

  const handleSubmit = () => {
    if (!canSubmit) {
      setStatusMessage('Enter the full 6-digit OTP before submitting.');
      return;
    }

    setStatusMessage(`OTP ${normalizedOtp} verified successfully.`);
  };

  const handleResend = () => {
    if (!canResend) {
      return;
    }

    setOtp('');
    setSecondsRemaining(INITIAL_SECONDS);
    setStatusMessage('A new OTP has been sent. The resend timer restarted.');
  };

  return (
    <ScreenShell
      onBack={onBack}
      subtitle="Interviewers usually check timer cleanup, button enablement, and whether your OTP input stays constrained to digits."
      title="OTP practice">
      <View style={styles.infoCard}>
        <Text style={styles.infoTitle}>Expected behavior</Text>
        <Text style={styles.infoText}>
          Submit should work only with 6 digits. Resend stays disabled for 60
          seconds, then becomes active again.
        </Text>
      </View>

      <View style={styles.timerCard}>
        <Text style={styles.timerLabel}>Resend timer</Text>
        <Text style={styles.timerValue}>{formatSeconds(secondsRemaining)}</Text>
      </View>

      <View style={styles.formCard}>
        <InputField
          accessibilityLabel="OTP code"
          error=""
          keyboardType="number-pad"
          label="One-time password"
          maxLength={6}
          onChangeText={handleOtpChange}
          placeholder="Enter 6 digits"
          value={otp}
        />

        <View style={styles.statusBox}>
          <Text style={styles.statusText}>{statusMessage}</Text>
        </View>

        <View style={styles.actionSpacing}>
          <Button disabled={!canSubmit} onPress={handleSubmit} text="Submit OTP" />
        </View>
        <View style={styles.secondarySpacing}>
          <Button
            disabled={!canResend}
            onPress={handleResend}
            text={canResend ? 'Resend OTP' : 'Resend locked'}
            variant={ButtonVariants.secondary}
          />
        </View>
      </View>
    </ScreenShell>
  );
};

const styles = StyleSheet.create({
  infoCard: {
    borderRadius: radii.lg,
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderWidth: 1,
    borderColor: colors.border,
  },
  infoTitle: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '800',
  },
  infoText: {
    marginTop: 8,
    color: colors.textMuted,
    fontSize: 14,
    lineHeight: 22,
  },
  timerCard: {
    marginTop: 18,
    borderRadius: radii.lg,
    backgroundColor: colors.surfaceSoft,
    padding: 20,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
  },
  timerLabel: {
    color: colors.accent,
    fontSize: 13,
    fontWeight: '800',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  timerValue: {
    marginTop: 8,
    color: colors.text,
    fontSize: 34,
    fontWeight: '900',
  },
  formCard: {
    marginTop: 18,
    borderRadius: radii.lg,
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderWidth: 1,
    borderColor: colors.border,
  },
  statusBox: {
    borderRadius: radii.md,
    backgroundColor: colors.surfaceSoft,
    paddingHorizontal: 14,
    paddingVertical: 14,
  },
  statusText: {
    color: colors.text,
    fontSize: 14,
    lineHeight: 20,
  },
  actionSpacing: {
    marginTop: 16,
  },
  secondarySpacing: {
    marginTop: 10,
  },
});

export default OtpPracticeScreen;
