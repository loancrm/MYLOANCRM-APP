import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';

const CustomInputFieldWithDebounce = ({
  label,
  value,
  onChangeText,
  placeholder,
  keyboardType = 'default',
  secureTextEntry = false,
  autoCapitalize = 'none',
  style,
  inputStyle,
  errorMessage,
  required,
  debounceDelay = 300, // debounce delay in ms
  ...restProps
}: any) => {
  const [internalValue, setInternalValue] = useState(value);

  useEffect(() => {
    setInternalValue(value);
  }, [value]);

  useEffect(() => {
    const handler = setTimeout(() => {
      if (internalValue !== value) {
        onChangeText(internalValue);
      }
    }, debounceDelay);

    return () => {
      clearTimeout(handler);
    };
  }, [internalValue, debounceDelay, onChangeText, value]);

  return (
    <View style={[styles.container, style]}>
      {label ? (
        <Text style={styles.label}>
          {label} {required && <Text style={{ color: 'red' }}>*</Text>}{' '}
        </Text>
      ) : null}
      <TextInput
        value={internalValue}
        onChangeText={setInternalValue}
        placeholder={placeholder}
        keyboardType={keyboardType}
        secureTextEntry={secureTextEntry}
        autoCapitalize={autoCapitalize}
        style={[styles.input, inputStyle]}
        {...restProps}
      />
      {errorMessage ? <Text style={styles.error}>{errorMessage}</Text> : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 1,
  },
  label: {
    marginBottom: 4,
    fontWeight: '400',
    fontSize: 14,
    color: '#212121',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 12,
    borderRadius: 8,
    paddingHorizontal: 8,
    outlineWidth: 0,
    margin: 0,
    color: '#212121',
  },
  error: {
    marginTop: 4,
    color: 'red',
    fontSize: 12,
  },
});

export default CustomInputFieldWithDebounce;
