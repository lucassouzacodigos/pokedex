import { router, Stack, useRouter } from "expo-router";
import { ScrollView, Text, TextInput, TouchableOpacity, View, Image } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { css, pokemonColors } from "./Styles";
import Botao from "../Components/botao"
import { useState } from "react";
import Header from "../Components/header"
import ItemBlock from "../Components/itemBlock"
import logo from '../assets/logo.webp'



export default function Card(props){

    const backgroundColor = pokemonColors[props.type];

    const router = useRouter()


    return(
        <TouchableOpacity onPress={() => router.push(props.goto)} style={[css.Card, {backgroundColor: backgroundColor}]}>
            <Text numberOfLines={1} adjustsFontSizeToFit style={{marginTop:10, marginLeft:10, fontSize:25, color:"white", fontWeight:"bold"}}>{props.texto}</Text>

            <Text numberOfLines={1} adjustsFontSizeToFit style={{backgroundColor:"rgba(0,0,0,0.1)", width:"50%", height:25, marginLeft:10,marginTop:2,alignItems:"end", textAlign:"center", fontWeight:"bold", color:"white", borderRadius:8}}>
                {props.type}
            </Text>

            <Image source={{uri : props.uri}} style={{height:100, width:100, position:"absolute", right:0, bottom:20}} />
        </TouchableOpacity>
    )
}