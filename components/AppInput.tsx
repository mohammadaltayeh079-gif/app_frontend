import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, TextInput, View } from 'react-native';

type Props = {
  placeholder: string;
  icon: keyof typeof Ionicons.glyphMap;
  secureTextEntry?: boolean;
};

export default function AppInput({
  placeholder,
  icon,
  secureTextEntry,
}: Props) {
  return (
    <View style={styles.container}>
      <Ionicons name={icon} size={20} color="#7B4FBF" />
      <TextInput
        placeholder={placeholder}
        placeholderTextColor="#8C84A1"
        secureTextEntry={secureTextEntry}
        style={styles.input}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E7DDF5',
    borderRadius: 18,
    paddingHorizontal: 14,
    paddingVertical: 14,
    gap: 10,
  },
  input: {
    flex: 1,
    fontSize: 15,
    color: '#24172F',
  },
});