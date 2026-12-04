import { useState } from 'react';
import { View, Text, TextInput, Pressable } from 'react-native';

export default function Idade() {
  // guarda o que a pessoa digitou (começa vazio)
  const [idade, setIdade] = useState('');
  // guarda a mensagem que vai aparecer na tela
  const [mensagem, setMensagem] = useState('');

  // função chamada quando aperta o botão
  function verificar() {
    // o TextInput sempre entrega TEXTO, então convertemos para número
    const numero = Number(idade);

    // primeiro: o campo está vazio ou não é um número?
    if (idade === '' || isNaN(numero)) {
      setMensagem('Digite uma idade válida');
    } else if (numero >= 18) {
      setMensagem('Maior de idade');
    } else {
      setMensagem('Menor de idade');
    }
  }

  return (
    <View className="flex-1 justify-center p-6 gap-4">
      <Text className="text-xl font-bold">Qual a sua idade?</Text>

      {/* campo de texto: value mostra o estado, onChangeText atualiza o estado */}
      <TextInput
        className="border border-gray-400 rounded-lg p-3 text-lg"
        placeholder="Digite sua idade"
        keyboardType="numeric"
        value={idade}
        onChangeText={setIdade}
      />

      {/* botão que chama a função verificar */}
      <Pressable className="bg-purple-600 rounded-lg p-3" onPress={verificar}>
        <Text className="text-white text-center font-bold">Verificar</Text>
      </Pressable>

      {/* mostra a mensagem que está guardada no estado */}
      <Text className="text-lg text-center">{mensagem}</Text>
    </View>
  );
}