import { StyleSheet, Text, TextInput, View } from 'react-native';

import { colors, radii } from '../theme';

const InputField = ({
  label,
  value,
  onChangeText,
  placeholder,
  error,
  keyboardType = 'default',
  secureTextEntry = false,
  autoCapitalize = 'none',
  autoCorrect = false,
  maxLength,
  accessibilityLabel,
}) => {
  return (
    <View style={styles.wrapper}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        accessibilityLabel={accessibilityLabel || label}
        autoCapitalize={autoCapitalize}
        autoCorrect={autoCorrect}
        keyboardType={keyboardType}
        maxLength={maxLength}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.textMuted}
        secureTextEntry={secureTextEntry}
        selectionColor={colors.primary}
        style={[styles.input, error ? styles.inputError : null]}
        value={value}
      />
      <Text
        accessibilityLiveRegion="polite"
        style={error ? styles.errorText : styles.helperText}>
        {error || ' '}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 4,
  },
  label: {
    marginBottom: 8,
    color: colors.text,
    fontSize: 14,
    fontWeight: '700',
  },
  input: {
    minHeight: 54,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    color: colors.text,
    fontSize: 15,
  },
  inputError: {
    borderColor: colors.danger,
  },
  helperText: {
    marginTop: 8,
    minHeight: 18,
    color: 'transparent',
    fontSize: 12,
  },
  errorText: {
    marginTop: 8,
    minHeight: 18,
    color: colors.danger,
    fontSize: 12,
    fontWeight: '600',
  },
});

export default InputField;
