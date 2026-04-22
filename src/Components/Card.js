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
            <Text>{props.texto}</Text>
        </TouchableOpacity>
    )
}