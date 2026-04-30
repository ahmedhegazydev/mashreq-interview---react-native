import { Pressable, StyleSheet, Text } from 'react-native';

import { ButtonVariants } from '../types';
import { colors, radii } from '../theme';

const buttonVariants = {
  [ButtonVariants.primary]: {
    container: {
      backgroundColor: colors.primary,
      borderColor: colors.primary,
      borderWidth: 1,
    },
    pressedContainer: {
      backgroundColor: colors.primaryPressed,
      borderColor: colors.primaryPressed,
    },
    text: {
      color: '#FFFFFF',
    },
  },
  [ButtonVariants.secondary]: {
    container: {
      backgroundColor: '#FFFFFF',
      borderColor: colors.primary,
      borderWidth: 1,
    },
    pressedContainer: {
      backgroundColor: '#FFF1E8',
    },
    text: {
      color: colors.primary,
    },
  },
  [ButtonVariants.link]: {
    container: {
      backgroundColor: 'transparent',
      borderColor: 'transparent',
      borderWidth: 1,
    },
    pressedContainer: {
      backgroundColor: '#FFF1E8',
    },
    text: {
      color: colors.accent,
    },
  },
  [ButtonVariants.danger]: {
    container: {
      backgroundColor: '#FFFFFF',
      borderColor: colors.danger,
      borderWidth: 1,
    },
    pressedContainer: {
      backgroundColor: '#FEECEB',
    },
    text: {
      color: colors.danger,
    },
  },
};

const Button = ({
  text,
  onPress,
  variant = ButtonVariants.primary,
  disabled = false,
  small = false,
  fullWidth = true,
}) => {
  const palette = buttonVariants[variant] || buttonVariants[ButtonVariants.primary];

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.base,
        fullWidth ? styles.fullWidth : styles.autoWidth,
        small ? styles.smallBase : styles.largeBase,
        palette.container,
        disabled ? styles.disabledContainer : null,
        pressed && !disabled ? palette.pressedContainer : null,
      ]}>
      <Text
        style={[
          styles.text,
          small ? styles.smallText : null,
          palette.text,
          disabled ? styles.disabledText : null,
        ]}>
        {text}
      </Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  base: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radii.md,
  },
  fullWidth: {
    width: '100%',
  },
  autoWidth: {
    alignSelf: 'flex-start',
  },
  largeBase: {
    minHeight: 56,
    paddingHorizontal: 20,
  },
  smallBase: {
    minHeight: 40,
    paddingHorizontal: 14,
  },
  text: {
    fontSize: 16,
    fontWeight: '700',
  },
  smallText: {
    fontSize: 14,
  },
  disabledContainer: {
    opacity: 0.45,
  },
  disabledText: {
    color: colors.textMuted,
  },
});

export default Button;
