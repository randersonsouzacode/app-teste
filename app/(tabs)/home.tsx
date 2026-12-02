import { useState } from 'react';
import { View, Text, TextInput, Pressable, Alert } from 'react-native';

export default function Home() {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');

  function entrar() {
    if (!email || !senha) {
      Alert.alert('Atenção', 'Preencha todos os campos');
      return;
    }
    Alert.alert('Sucesso', `Bem-vindo, ${email}!`);
    setSenha(''); // limpa o campo de senha
  }

  return (
    <View className="flex-1 justify-center p-6 gap-3 " >
      <Text className="mb-4 text-3xl font-bold justify-center items-center text-center" > Code Shark 🦈</Text>

      <TextInput
        value={email}
        onChangeText={setEmail}
        placeholder="Email"
        keyboardType="email-address"
        autoCapitalize="none"
        className="rounded-xl border border-gray-300 px-4 py-3"
      />

      <TextInput
        value={senha}
        onChangeText={setSenha}
        placeholder="Senha"
        secureTextEntry
        className="rounded-xl border border-gray-300 px-4 py-3"
      />

      <Pressable onPress={entrar} className="mt-2 rounded-xl bg-black py-4 active:opacity-80">
        <Text className="text-center font-bold text-white">Entrar</Text>
      </Pressable>
    </View>
  );
}