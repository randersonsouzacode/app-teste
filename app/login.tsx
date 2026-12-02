import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';

export default function Login() {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');

 

  function entrar() {
    // aqui depois entra a autenticação real
    router.replace('/home'); // router place leva pras tabs sem deixar o login no histórico, então o botão voltar não retorna pra ele
  }

  return (
    <View className="flex-1 justify-center px-6 bg-white">
      <Text className="text-3xl font-bold text-center mb-8">Login</Text>
      <TextInput className="border border-gray-300 rounded-lg p-3 mb-4"
        placeholder="E-mail" value={email} onChangeText={setEmail}
        keyboardType="email-address" autoCapitalize="none" />
      <TextInput className="border border-gray-300 rounded-lg p-3 mb-6"
        placeholder="Senha" value={senha} onChangeText={setSenha} secureTextEntry />
      <TouchableOpacity className="bg-blue-600 rounded-lg p-4" onPress={entrar}>
        <Text className="text-white text-center font-semibold">Entrar</Text>
      </TouchableOpacity>

       <TouchableOpacity onPress={() => router.push('/esqueci-senha')}>
  <Text className="text-blue-600 text-right mb-6">Esqueci minha senha</Text>
</TouchableOpacity>
    </View>
    
  );
}