import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';

export default function EsqueciSenha() {
  const [email, setEmail] = useState('');
  return (
    <View className="flex-1 justify-center px-6 bg-white">
      <Text className="text-2xl font-bold text-center mb-6">Recuperar senha</Text>
      <TextInput className="border border-gray-300 rounded-lg p-3 mb-6"
        placeholder="Seu e-mail" value={email} onChangeText={setEmail}
        keyboardType="email-address" autoCapitalize="none" />
      <TouchableOpacity className="bg-blue-600 rounded-lg p-4 mb-4"
        onPress={() => { /* depois: enviar e-mail de recuperação */ router.back(); }}>
        <Text className="text-white text-center font-semibold">Enviar</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => router.back()}>
        <Text className="text-center text-gray-500">Voltar ao login</Text>
      </TouchableOpacity>
    </View>
  );
}