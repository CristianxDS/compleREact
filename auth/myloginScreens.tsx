import { Alert, Button, StyleSheet, Text, TextInput, View } from 'react-native'
import React, { use, useState } from 'react'
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../firebase/configfirebase';

export default function myloginScreens({navigation}:any) {
  const [correo, setcorreo] = useState('')
  const [contra, setcontra] = useState('')

  function login(){
    signInWithEmailAndPassword(auth, correo, contra)
  .then((userCredential) => {
    const user = userCredential.user;

    navigation.navigate('MyTabs');
  })
  .catch((error) => {
    const errorCode = error.code;
    const errorMessage = error.message;
    Alert.alert(errorCode,errorMessage);
  });
  }
  return (
    <View >
      <Text>Login</Text>
      <View>
      <TextInput style={styles.txt} placeholder='Ingresar el correo'
      onChangeText={setcorreo}
      />
      <TextInput style={styles.txt} placeholder=' Ingresar la contraseña'
      secureTextEntry
      onChangeText={setcontra}
      />
      </View>
      <Button title='Ingresar ' onPress={login}></Button>
    </View>
    
  )
}

const styles = StyleSheet.create({
  container:{
    flex:1,
        fontSize:20,
        paddingBottom:10,
        alignItems:'center',
        textAlign:'center'
  },
  txt:{
margin:30,
fontSize:30,
flex:1,
borderRadius:30,
  }
})