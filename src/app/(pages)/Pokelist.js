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
import axios from "axios";



export default function Pokelist(){

    const [pokemonList, setPokemonList] = useState([])
    const [linkGetPokemons, setLinkGetPokemons] = useState("https://pokeapi.co/api/v2/pokemon/?offset=0&limit=10")

    const getNextPokemons = async () => {
        const result = await axios.get(linkGetPokemons)
        const requestResult = result.data
        setLinkGetPokemons(requestResult.next)

        const detailedPokemons = await Promise.all(
        requestResult.results.map(async (item) => {
            const res = await axios.get(item.url)
            return res.data
        })
    )

        setPokemonList((prevList) => [...prevList, ...detailedPokemons])
        console.log(requestResult.results)
    }



    return(
        <SafeAreaView style={[css.safeArea, css.FlexCenter]}>
                    <Stack.Screen options={{headerShown: false}} />
        
                    <View style={[css.quadrado,css.FlexCenter, {justifyContent:"start"}]}> 
 
        
                        <View style={{width:"100%", alignItems:"start", marginTop:10, height:"10%"}}>
                            <Image source={logo}  style={{height:100, width:200, resizeMode:"contain"}}></Image>
                        </View>


                        <ScrollView style={{ height:"auto", width:"100%"}} 
                        contentContainerStyle={{flexDirection:"row", flexWrap:"wrap", alignItems:"center", justifyContent:"center"}}>
                                            {pokemonList.map((item, idx) => {
                                                const image =
                                                    item.sprites?.other?.home?.front_default ||
                                                    item.sprites?.front_default

                                                return (
                                                    // <View
                                                    //     key={idx}
                                                    //     style={{ margin: 10, alignItems: "center" }}
                                                    // >
                                                    //     <Image
                                                    //         source={{ uri: image }}
                                                    //         style={{ width: 80, height: 80 }}
                                                    //     />
                                                    //     <Text style={{ textTransform: "capitalize" }}>
                                                    //         {item.name}
                                                    //     </Text>
                                                    // </View>
                                                    <Card key={idx} goto={`${idx+1}`} texto={item.species.name} uri={image}  type={item.types?.[0]?.type.name} />
                                                    
                                                )
                                            })}

                                       {/* <Card goto={`${index}`} key={index} type={"normal"} texto={index}></Card> */}

                        </ScrollView>

                        
                        <Botao acao={getNextPokemons} largura={"90%"}  text="Carregar mais" altura={50} cor="lightblue"/> 




        
        
                    </View>
        
                </SafeAreaView>
    )
}

