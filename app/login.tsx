import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Image } from 'react-native';
import { router } from 'expo-router';

export default function Login() {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');

  function entrar() {
    // aqui depois entra a autenticação real
    router.replace('/home'); // router place leva pras tabs sem deixar o login no histórico, então o botão voltar não retorna pra ele
  }

  return (

    
    <View className="flex-1 justify-center bg-white px-6">


    <Image
        source={require('../assets/images/code-shark-icon-1024.png')}
        className="mb-10 h-28 w-72 justify-center items-center self-center"
        resizeMode="contain"
      />

      <Text className="mb-8 text-center text-3xl font-bold"></Text>
      <TextInput
        className="mb-4 rounded-lg border border-gray-300 p-3"
        placeholder="E-mail"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />
      <TextInput
        className="mb-6 rounded-lg border border-gray-300 p-3"
        placeholder="Senha"
        value={senha}
        onChangeText={setSenha}
        secureTextEntry
      />
      <TouchableOpacity className="rounded-lg bg-blue-600 p-4" onPress={entrar}>
        <Text className="text-center font-semibold text-white">Entrar</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => router.push('/esqueci-senha')}>
        <Text className="mb-6 text-right text-blue-600">Esqueci minha senha</Text>
      </TouchableOpacity>

      
    </View>
  );
}
