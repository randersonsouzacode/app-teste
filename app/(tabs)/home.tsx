import { useState } from 'react';
import { View, Text, TextInput, Pressable, Alert, TouchableOpacity } from 'react-native';
import { Link } from 'expo-router';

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
    <View className="flex-1 justify-center gap-3 p-6 text-center">
      <Text className="mb-4 items-center justify-center text-center text-3xl font-bold">
        {' '}
        Bem vindo🦈
      </Text>
      <Pressable onPress={entrar} className="mt-2 rounded-xl bg-blue-800 py-4 active:opacity-80">
        <Text className="text-center font-bold text-white ">Entrar</Text>
      </Pressable>

      <Link href="/idade" asChild>
        <TouchableOpacity className="self-center mt-2 rounded-xl bg-purple-600 p-4 activeOpacity={0.7}">
          <Text className="text-lg font-bold text-white">Testar verificador de idade</Text>
        </TouchableOpacity>

        
      </Link>
    </View>
  );
}
