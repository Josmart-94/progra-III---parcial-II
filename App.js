import React, {useEffect,useState} from 'react';
import {View,Text,TextInput,Button,FlatList} from 'react-native';
import axios from 'axios';

const API="http://TU_IP:8080/api/tareas";

export default function App(){
const[tareas,setTareas]=useState([]);
const[titulo,setTitulo]=useState("");
const[descripcion,setDescripcion]=useState("");

const cargar=async()=>{const r=await axios.get(API);setTareas(r.data);}
const agregar=async()=>{await axios.post(API,{titulo,descripcion});setTitulo("");setDescripcion("");cargar();}
const eliminar=async(id)=>{await axios.delete(`${API}/${id}`);cargar();}

useEffect(()=>{cargar();},[]);

return(
<View style={{padding:20}}>
<Text>CRUD Tareas SDK 54</Text>
<TextInput placeholder="Titulo" value={titulo} onChangeText={setTitulo}/>
<TextInput placeholder="Descripcion" value={descripcion} onChangeText={setDescripcion}/>
<Button title="Agregar" onPress={agregar}/>
<FlatList data={tareas} keyExtractor={i=>i.id.toString()}
renderItem={({item})=>(
<View>
<Text>{item.titulo}</Text>
<Button title="Eliminar" onPress={()=>eliminar(item.id)}/>
</View>
)}/>
</View>);
}