import { Stack } from "expo-router";
import { ScrollView, Text, TextInput, TouchableOpacity, View, Image } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { css } from "../../Components/Styles";
import Botao from "../../Components/botao"
import { useState } from "react";
import Header from "../../Components/header"
import ItemBlock from "../../Components/itemBlock"
import logo from '../../assets/logo.webp'
import Card from "../../Components/Card";



export default function Pokelist(){




    return(
        <SafeAreaView style={[css.safeArea, css.FlexCenter]}>
                    <Stack.Screen options={{headerShown: false}} />
        
                    <View style={[css.quadrado,css.FlexCenter, {justifyContent:"start"}]}> 
        
                        <View style={{width:"100%", alignItems:"start", marginTop:10, height:"10%", backgroundColor:"red"}}>
                            <Image source={logo}  style={{height:100, width:200, resizeMode:"contain"}}></Image>
                        </View>

                        <ScrollView style={{backgroundColor:"pink", height:"auto", width:"100%"}} 
                        contentContainerStyle={{flexDirection:"row", flexWrap:"wrap"}}>
                            {Array.from({length: 20}).map((card, index) => {
                                return(
                                    <Card goto={`${index}`} key={index} type={"normal"} texto={index}></Card>
                                )
                            })}
                        </ScrollView>

                        <View style={{width:"100%", alignItems:"start", marginTop:10, height:"10%", backgroundColor:"red"}}>
                            <Image source={logo}  style={{height:100, width:200, resizeMode:"contain"}}></Image>
                        </View>


        
                        <Text>Pokelist</Text>
        
                    </View>
        
                </SafeAreaView>
    )
}