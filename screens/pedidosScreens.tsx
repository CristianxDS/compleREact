import {  Button, FlatList, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import { push, ref } from 'firebase/database';
import { db } from '../firebase/configfirebase';


export default function pedidosScreens() {
    const [fecha, setfecha] = useState('');
    const [mesa, setmesa] = useState('');
    const [orden, setorden] = useState<ItemOrden[]>([]);
    const [data, setdata] = useState<ItemOrden[]>([]);
interface ItemOrden{
nombre:string
precio:{real:number}
}

    useEffect(() => {
        async function cargardatos() {
            const respuesta=await fetch('https://jritsqmet.github.io/web-api/menu2.json')
            const json=await respuesta.json();
            setdata(json.platillos)
            
        }
        cargardatos();
    }, [])
    
//agregar ordenr 
function agregarorder(item:ItemOrden){
    setorden(pre=>[...pre,item])
    alert('se agregado la order'+item.nombre)
}

//suma de los platos que se van seleccionando seleccionados 
 const total=orden.reduce((suma,item)=>suma+item.precio.real,0)

// Guardar ordern 
function guardarOrden(){
    if(mesa&&fecha&&orden.length===0){
        alert('llenar todos los campos y elegir una orden')
    }
    const nuevaOrden={
    id:Date.now(),
    fecha,
    mesa,
    platillo:orden,
    total
    }
      if(!mesa&&!fecha&&orden.length===0){
        alert('llenar todos los campos y elegir una orden')
    }else{
          push(ref(db, 'OrdeneSolito/'),nuevaOrden)
          alert('Se a guardado su orden')
          setfecha('')
          setmesa('')
          setorden([])
    }
  
    
}


  return (
    <View>
      <Text>pedidos</Text>
      <Text>TOTAL DE LA ORDEN: {total}$</Text>
      <TextInput placeholder='ingresar la fecha' onChangeText={setfecha}/>
       <TextInput placeholder='ingresar la mesa' onChangeText={setmesa}/>
    <FlatList
    data={data}
    renderItem={({item})=>(
        <View>
            <Text>Platillo: {item.nombre} Precio: {item.precio.real}$</Text>
            <TouchableOpacity onPress={()=>agregarorder(item)}>
                
                <Text>Agregar +</Text>
            </TouchableOpacity>
        </View>
    )}
    />
    <Button title='GUARDAR ORDEN' onPress={guardarOrden}/>
    </View> 
  )
}

const styles = StyleSheet.create({})