import { FlatList, Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import { onValue, ref } from 'firebase/database';
import { db } from '../firebase/configfirebase';

export default function ordenesScreens() {
    const [ordenseleccionada, setordenseleccionada] = useState<Orden|null>(null);
    const [orden, setorden] = useState<Orden[]>([]);
    const [modal, setmodal] = useState(false);
interface ItemOrden{
nombre:string
precio:{real:number}
total:number
}
interface Orden{
    id:string
    fecha:string
    mesa:string
    platillo:ItemOrden[]
    total:string
}

useEffect(() => {

const starCountRef = ref(db, 'OrdeneSolito/');
onValue(starCountRef, (snapshot) => {
  const data = snapshot.val();
    if(data){
        const lista=Object.values(data)
        setorden(lista as Orden[])
    }else{
        setorden([])
    }
})
    
}, [])

const abrir=(orden:Orden)=>{
    setordenseleccionada(orden)
    setmodal(true)
}


const cerrar=()=>{
setordenseleccionada(null)
setmodal(false)
}


  return (
    <View>
      <Text>ordenes</Text>
      <FlatList
      data={orden}
      renderItem={({item})=>(
        <TouchableOpacity onPress={()=>(abrir(item))}>
            <View>
                <Text>Fecha: {item.fecha} Mesa:{item.mesa}</Text>
                <Text>Total: {item.total}</Text>
            </View>
        </TouchableOpacity>
      )}
      />
      <Modal visible={modal}>
      <View>
        {ordenseleccionada?.platillo.map((platillos)=>(
            <View>
            <Text>Nombre del plato: {platillos.nombre} Precio U: {platillos.precio.real}$ </Text>
                <Text>____________________________</Text>
              
                </View>
        ))}
      </View>
        <TouchableOpacity onPress={cerrar}>
                    <Text>CERRAR </Text>
                </TouchableOpacity>
      </Modal>
    </View>
  )
}

const styles = StyleSheet.create({})