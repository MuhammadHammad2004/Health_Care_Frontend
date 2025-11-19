import React from 'react';
import { View, TextInput, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function IconInput({
  icon,
  placeholder,
  secure = false,
  value,
  onChangeText,
  toggleSecure,
  secureVisible,
}) {
  return (
    <View className="flex-row h-14 rounded-lg border border-gray-300 bg-white/80 px-3 items-center">
      <Ionicons name={icon} size={22} color="#9ca3af" />
      <TextInput
        className="flex-1 ml-2 text-base text-[#333]"
        placeholder={placeholder}
        placeholderTextColor="#9ca3af"
        secureTextEntry={secure && !secureVisible}
        value={value}
        onChangeText={onChangeText}
        autoCapitalize="none"
      />
      {secure && (
        <Pressable onPress={toggleSecure}>
          <Ionicons
            name={secureVisible ? 'eye-off' : 'eye'}
            size={22}
            color="#9ca3af"
          />
        </Pressable>
      )}
    </View>
  );
}
