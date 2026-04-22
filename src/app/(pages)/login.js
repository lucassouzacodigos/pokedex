import { Stack, useRouter } from "expo-router";
import { ScrollView, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { css } from "../../Components/Styles";
import Botao from "../../Components/botao"
import { useState } from "react";


const teste = () => {
    router.push("/home")
}



export default function login(){
    const router = useRouter()


    const [user, setUser] = useState('') 
    const [senha, setSenha] = useState('') 




    return(


        <SafeAreaView style={[css.safeArea, css.FlexCenter]}>
            <Stack.Screen options={{headerShown: false}} />

            <View style={[css.quadrado,css.FlexCenter]}> 



                <Botao largura={200} text="Começar!" acao={router.push("/Pokelist")} cor="#3DC2FF"></Botao>


            </View>

        </SafeAreaView>
    )
}