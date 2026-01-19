import React from 'react';
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';

type CustomInputFieldProps = {
  label?: string;
  value: string;
  onChangeText: (text: string) => void;
  onBlur?: () => void;
  placeholder?: string;
  keyboardType?: 'default' | 'numeric' | 'email-address' | 'phone-pad';
  secureTextEntry?: boolean;
  autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters';
  style?: any;
  inputStyle?: any;
  errorMessage?: string;
  required?: boolean;
  min?: number;
  max?: number;
  multiline?: boolean;
  numberOfLines?: number;
  rightIcon?: React.ReactNode;
  onRightIconPress?: () => void;
};

const CustomInputField: React.FC<CustomInputFieldProps> = ({
  label,
  value,
  onChangeText,
  onBlur,
  placeholder,
  keyboardType = 'default',
  secureTextEntry = false,
  autoCapitalize = 'none',
  style,
  inputStyle,
  errorMessage,
  required,
  min,
  max,
  multiline = false,
  numberOfLines = 4,
  rightIcon,
  onRightIconPress,
  ...restProps
}) => {

  const handleChange = (text: string) => {
    if (keyboardType === 'numeric' && (min !== undefined || max !== undefined)) {
      const numericValue = Number(text);
      if (
        text === '' ||
        (!isNaN(numericValue) &&
          (min === undefined || numericValue >= min) &&
          (max === undefined || numericValue <= max))
      ) {
        onChangeText(text);
      }
    } else {
      onChangeText(text);
    }
  };

  return (
    <View style={[styles.container, style]}>
      {label && (
        <Text style={styles.label}>
          {label} {required && <Text style={{ color: 'red' }}>*</Text>}
        </Text>
      )}

      {/* INPUT + ICON CONTAINER */}
      <View style={styles.inputWrapper}>
        <TextInput
          value={value}
          onChangeText={handleChange}
          onBlur={onBlur}
          placeholder={placeholder}
          keyboardType={keyboardType}
          secureTextEntry={secureTextEntry}
          autoCapitalize={autoCapitalize}
          style={[
            styles.input,
            multiline && styles.multilineInput,
            inputStyle
          ]}
          multiline={multiline}
          numberOfLines={multiline ? numberOfLines : 1}
          textAlignVertical={multiline ? 'top' : 'center'}
          {...restProps}
        />

        {rightIcon && (
          <TouchableOpacity
            onPress={onRightIconPress}
            activeOpacity={0.7}
            style={styles.iconContainer}
          >
            {rightIcon}
          </TouchableOpacity>
        )}
      </View>

      {errorMessage ? (
        <Text style={styles.error}>{errorMessage}</Text>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 6,
  },
  label: {
    marginBottom: 4,
    fontWeight: '600',
    fontSize: 14,
    color: '#212121',
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 8,
    backgroundColor: '#fff',
  },
  input: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 8,
    color: '#212121',
    outlineWidth: 0,
  },
  multilineInput: {
    height: 120,
  },
  iconContainer: {
    paddingLeft: 8,
  },
  error: {
    marginTop: 4,
    color: 'red',
    fontSize: 12,
  },
});

export default CustomInputField;
