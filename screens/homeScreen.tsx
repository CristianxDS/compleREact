import { Button, StyleSheet, Text, TextInput, View } from 'react-native'
import React from 'react'

export default function homeScreen({navigation}:any) {
  return (
    <View>
      <Button  title='Menus' onPress={()=>navigation.navigate('Menus')}/>
         <Button title='Login' onPress={()=>navigation.navigate('Login')}/>
    </View>
  )
}

const styles = StyleSheet.create({
    btn:{

    }
})