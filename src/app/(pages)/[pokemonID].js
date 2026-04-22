import { Stack, useLocalSearchParams } from "expo-router";
import { ScrollView, Text, TextInput, TouchableOpacity, View, Image } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { css } from "../../Components/Styles";
import Botao from "../../Components/botao"
import { useState } from "react";
import Header from "../../Components/header"
import ItemBlock from "../../Components/itemBlock"
import logo from '../../assets/logo.webp'
import Card from "../../Components/Card";



export default function PokemonDescription(props){
    
    const { pokemonID } = useLocalSearchParams()


    return(
        <SafeAreaView style={[css.safeArea, css.FlexCenter]}>
                    <Stack.Screen options={{headerShown: false}} />
        
                    <View style={[css.quadrado,css.FlexCenter]}> 

                        <Text>{pokemonID}</Text>

                    </View>
        
                </SafeAreaView>
    )
}