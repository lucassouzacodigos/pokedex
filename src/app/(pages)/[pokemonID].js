import { Stack, useLocalSearchParams } from "expo-router";
import { ScrollView, Text, TextInput, TouchableOpacity, View, Image } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { css, pokemonColors } from "../../Components/Styles";
import Botao from "../../Components/botao"
import {   useEffect, useState } from "react";
import Header from "../../Components/header"
import ItemBlock from "../../Components/itemBlock"
import logo from '../../assets/logo.webp'
import Card from "../../Components/Card";
import axios from "axios";
const traducoes = require('../../Components/traducao.json');



export default function PokemonDescription(props){
    
    const { pokemonID } = useLocalSearchParams()
    const [pokemonInfo, setPokemonInfo] = useState(null)
    const backgroundColor = pokemonColors[pokemonInfo?.types?.[0]?.type.name];

    const getPokemon = async () => {
        const result = await axios.get(`https://pokeapi.co/api/v2/pokemon/${pokemonID}/`)
        setPokemonInfo(result.data)
    }

    const [aba, setAba] = useState("sobre")

    useEffect(()=>{
        getPokemon()
    }, [])



    return(
        <SafeAreaView style={[css.safeArea, css.FlexCenter]}>
                    <Stack.Screen options={{headerShown: false}} />
        
                    <View style={[css.quadrado,css.FlexCenter, {backgroundColor:backgroundColor}]}> 

                        <View style={{ width:"100%", height:"35%", justifyContent:"center", alignItems:"center"}}>

                            <Text numberOfLines={1} adjustsFontSizeToFit style={{marginTop:10, marginLeft:10, fontSize:35, color:"white", fontWeight:"bold", position:"absolute", top:0, left:0}}>{pokemonInfo?.species?.name}</Text>

                            <Text numberOfLines={1} adjustsFontSizeToFit style={{marginTop:10, marginLeft:10, fontSize:35, color:"white", fontWeight:"bold", position:"absolute", top:0, right:10}}>#{pokemonID}</Text>

                            <Text numberOfLines={1} adjustsFontSizeToFit style={{backgroundColor:"rgba(0,0,0,0.1)", width:"30%", height:25, position:"absolute", left:0,top:80 ,alignItems:"end", textAlign:"center", fontWeight:"bold", color:"white", borderRadius:8}}> {pokemonInfo?.types?.[0]?.type.name}
                            </Text>

                            <Image source={{uri: pokemonInfo?.sprites?.other?.home?.front_default || pokemonInfo?.sprites?.front_default}} style={{height:200, width:200}}></Image>

                        </View>
                        



                        <View style={{width:"100%", height:"65%", backgroundColor:"white", borderTopEndRadius:15, borderTopStartRadius:15}}>

                            <View style={{width:"100%", backgroundColor:"transparent", height:120, flexDirection:"row", justifyContent:"space-around", textAlign:"center", alignItems:"center"}}>
                                <TouchableOpacity onPress={() => setAba("sobre")} style={{width:"25%", justifyContent:"center", backgroundColor:"transparent"}}>
                                    <Text style={{textAlign:"center", color:"black", fontWeight:"bold", fontSize:15, borderBottomColor:"black", borderBottomWidth:2, paddingBottom:30}}>
                                        Sobre
                                    </Text>
                                </TouchableOpacity>
                                <TouchableOpacity onPress={() => setAba("status")} style={{width:"25%", backgroundColor:"transparent"}}>
                                    <Text style={{textAlign:"center", color:"black", fontWeight:"bold", fontSize:15, borderBottomColor:"black", borderBottomWidth:2, borderStyle:"solid", paddingBottom:30}}>
                                        Status
                                    </Text>
                                </TouchableOpacity>
                                <TouchableOpacity onPress={() => setAba("movimentos")} style={{width:"25%", backgroundColor:"transparent"}}>
                                    <Text style={{textAlign:"center", color:"black", fontWeight:"bold", fontSize:15, borderBottomColor:"black", borderBottomWidth:2, borderStyle:"solid", paddingBottom:30}}>
                                        Movimentos
                                    </Text>
                                </TouchableOpacity>
                            </View>
                            

                            <View style={{width:"100%", flex:1, justifyContent:"flex-start", alignItems:"center", padding:20}}>
    
                            {/* ===================== SOBRE ===================== */}
                            {aba === "sobre" && (
                            <View style={{width:"100%"}}>
                                <Text style={{fontSize:18, fontWeight:"bold", marginBottom:10}}>
                                    {traducoes.ui.about}
                                </Text>

                                <Text>{traducoes.ui.height}: {pokemonInfo?.height}</Text>
                                <Text>{traducoes.ui.weight}: {pokemonInfo?.weight}</Text>

                                <Text style={{marginTop:10, fontWeight:"bold"}}>
                                    {traducoes.ui.types}:
                                </Text>
                                {pokemonInfo?.types?.map((t, index) => (
                                    <Text key={index}>
                                        - {traducoes.types?.[t.type.name] || t.type.name}
                                    </Text>
                                ))}

                                <Text style={{marginTop:10, fontWeight:"bold"}}>
                                    {traducoes.ui.abilities}:
                                </Text>
                                {pokemonInfo?.abilities?.map((a, index) => (
                                    <Text key={index}>
                                        - {a.ability.name}
                                    </Text>
                                ))}
                            </View>
                        )}

                            {/* ===================== STATUS ===================== */}
                            {aba === "status" && (
                            <View style={{width:"100%"}}>
                                <Text style={{fontSize:18, fontWeight:"bold", marginBottom:10}}>
                                    {traducoes.ui.status}
                                </Text>

                                {pokemonInfo?.stats?.map((stat, index) => (
                                    <View key={index} style={{marginBottom:8}}>
                                        <Text>
                                            {traducoes.stats?.[stat.stat.name] || stat.stat.name}: {stat.base_stat}
                                        </Text>

                                        <View style={{
                                            height:6,
                                            backgroundColor:"#ddd",
                                            borderRadius:5,
                                            overflow:"hidden"
                                        }}>
                                            <View style={{
                                                width: `${stat.base_stat}%`,
                                                height:"100%",
                                                backgroundColor:"green"
                                            }}/>
                                        </View>
                                    </View>
                                ))}
                            </View>
                        )}

                            {/* ===================== MOVIMENTOS ===================== */}
                            {aba === "movimentos" && (
                                <View style={{width:"100%"}}>
                                    <Text style={{fontSize:18, fontWeight:"bold", marginBottom:10}}>
                                        {traducoes.ui.moves}
                                    </Text>

                                    <ScrollView style={{height:300}}>
                                        {pokemonInfo?.moves?.slice(0, 20).map((move, index) => (
                                            <Text key={index}>
                                                - {move.move.name}
                                            </Text>
                                        ))}
                                    </ScrollView>
                                </View>
                            )}

                        </View>


                        </View>

                    </View>


        
                </SafeAreaView>
    )
}