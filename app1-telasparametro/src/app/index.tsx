
import React from 'react';
import { Link, router } from 'expo-router';

import { View, Pressable, Text, TextInput, StyleSheet, Button} from 'react-native';

export default function Page() {
  const [texto, onChangeText] = React.useState('');
  const [number, onChangeNumber] = React.useState('');
  return (
    <View style={styles.container}>
        <Text>Digite o ID do usuário e o limite</Text>
       <TextInput style={styles.input} onChangeText={onChangeText} value={texto}/>
       <Text>Digite o limite</Text>
       <TextInput style={styles.input} onChangeText={onChangeNumber} value={number} keyboardType="numeric"/>

       <Button title="Ir para usuário" onPress={() => router.navigate({pathname: '/user/[id]',params: { id: texto, limit: number }})} />
      
    </View>
  );
}

const styles = StyleSheet.create({
  input: {
    height: 40,
    width: 200,
    borderColor: 'gray',
    borderWidth: 1,
    marginBottom: 10,
    paddingHorizontal: 10,

  },
  container: {    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

