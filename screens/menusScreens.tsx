import { FlatListComponent, StyleSheet, Text, View, Image } from 'react-native'
import React, { useEffect, useState } from 'react'
import { jsx } from 'react/jsx-runtime';
import { FlatList } from 'react-native-gesture-handler';

export default function menusScreens() {
    const [data, setdata] = useState<Platillo[]>([]);
    
    useEffect(() => {
     async function cargarDatos() {
        const respuesta=await fetch('https://jritsqmet.github.io/web-api/menu2.json')
        const json=await respuesta.json();
        setdata(json.platillos)
        
     }
     cargarDatos();
    }, [])
    interface Platillo{
        nombre:string
        precio:{real:number}
        imagen:string
    }
  return (
    <View>
      <Text style={styles.tt}>MENUS</Text>
      <View>
        <FlatList
        data={data}
        renderItem={({item})=>(
            <View style={styles.container}>
            <Text style={styles.txt}>{item.nombre}  -  {item.precio.real} $</Text>
           <Image style={styles.img} source={{uri:item.imagen}}/>
           </View>
        )}
        />
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
    tt:{
        fontSize:70,
        textAlign:'center',
        fontWeight:'bold',
        color:'blue'
    },
    container:{
        flex:1,
        fontSize:20,
        paddingBottom:10,
        alignItems:'center',
        textAlign:'center'
    },
    img:{
        width:100,
        height:100,
        },
    txt:{fontSize:20,
        textAlign:'center',
        fontWeight:'bold',
    }
})