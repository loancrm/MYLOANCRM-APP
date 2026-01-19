import React, { useMemo } from 'react';
import {
  ActivityIndicator,
  GestureResponderEvent,
  StyleSheet,
  Text,
  TextStyle,
  TouchableOpacity,
  ViewStyle,
} from 'react-native';

type SubmitButtonProps = {
  title: string;
  onPress: (event: GestureResponderEvent) => void;
  disabled?: boolean;
  loading?: boolean;
  buttonStyle?: ViewStyle;
  textStyle?: TextStyle;
  variant?: 'contained' | 'outlined';
  size?: 'small' | 'medium' | 'large'; // 👈 NEW
};

const CustomSubmitButton: React.FC<SubmitButtonProps> = React.memo(
  ({
    title,
    onPress,
    disabled = false,
    loading = false,
    buttonStyle,
    textStyle,
    variant = 'contained',
    size = 'medium', // 👈 DEFAULT
  }) => {
    /** Variant Style Logic */
    const variantStyle = useMemo(() => {
      return variant === 'outlined'
        ? styles.outlinedButton
        : styles.containedButton;
    }, [variant]);

    /** Disabled Style */
    const disableStyle = useMemo(
      () => (disabled ? styles.disabledButton : {}),
      [disabled]
    );

    /** Text Color Logic */
    const variantText = useMemo(() => {
      return variant === 'outlined'
        ? styles.outlinedText
        : styles.containedText;
    }, [variant]);

    /** SIZE LOGIC */
    const sizeStyle = useMemo(() => {
      switch (size) {
        case 'small':
          return styles.smallButton;
        case 'large':
          return styles.largeButton;
        default:
          return styles.mediumButton;
      }
    }, [size]);

    const sizeTextStyle = useMemo(() => {
      switch (size) {
        case 'small':
          return styles.smallText;
        case 'large':
          return styles.largeText;
        default:
          return styles.mediumText;
      }
    }, [size]);

    return (
      <TouchableOpacity
        style={{
          ...styles.baseButton,
          ...variantStyle,
          ...sizeStyle,
          ...disableStyle,
          ...buttonStyle,
          pointerEvents: disabled || loading ? 'none' : 'auto',
        }}
        onPress={onPress}
        disabled={disabled || loading}
        activeOpacity={0.7}
      >
        {loading ? (
          <ActivityIndicator
            color={variant === 'outlined' ? '#535AB4' : '#fff'}
          />
        ) : (
          <Text style={{ ...variantText, ...sizeTextStyle, ...textStyle }}>
            {title}
          </Text>
        )}
      </TouchableOpacity>
    );
  }
);

const styles = StyleSheet.create({
  baseButton: {
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },

  /** CONTAINED */
  containedButton: {
    backgroundColor: '#535AB4',
  },
  containedText: {
    color: '#fff',
    fontWeight: '600',
  },

  /** OUTLINED */
  outlinedButton: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: '#535AB4',
  },
  outlinedText: {
    color: '#535AB4',
    fontWeight: '600',
  },

  /** DISABLED */
  disabledButton: {
    opacity: 0.6,
  },

  /** SIZE BUTTON STYLES */
  smallButton: {
    paddingVertical: 6,
    paddingHorizontal: 14,
  },
  mediumButton: {
    paddingVertical: 12,
    paddingHorizontal: 20,
  },
  largeButton: {
    paddingVertical: 16,
    paddingHorizontal: 26,
  },

  /** SIZE TEXT STYLES */
  smallText: {
    fontSize: 12,
  },
  mediumText: {
    fontSize: 16,
  },
  largeText: {
    fontSize: 20,
  },
});

export default CustomSubmitButton;
