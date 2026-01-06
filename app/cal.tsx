import { View, Text, Button,TextInput } from 'react-native'
import React from 'react'
import { useRouter } from 'expo-router'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useState } from 'react'

export default function cal() {
    const router=useRouter()
    const [side, setSide] = useState(0)
    const [arae, setArae] = useState(0)

  function calArae (){
var result =side*side
    setArae(result)
  }

  return (
    <SafeAreaView style={{gap:10,justifyContent:'center',alignItems:'center',backgroundColor:"pink",padding:20,height:'100%'}}>
    <View style={{display:'flex',justifyContent:'center',alignItems:'center',backgroundColor:'white',width:'90%',height:'50%',gap:20,borderRadius:20}}>
      <View style={{alignItems:'center'}}>
      <Text style={{fontSize:30}}>คำนวณพื้นที่สี่เหลี่ยมจัตุรัส</Text>
      <Text style={{fontSize:15}}>ขนาดด้าน : {side}, พื้นที่สี่เหลี่ยมจตุรัส : {arae}</Text>
      </View>

      <TextInput style={{borderWidth: 1, height:'10%',width:'80%'}}
      placeholder='' 
      onChangeText={(e) => setSide(Number(e))}/>
      <Button title='คำนวณ' onPress={()=> calArae()} color={"pink"}/>
      <Button title='กลับหน้าหลัก' onPress={()=> router.navigate("/")}/>
      <Button title='คำนวณลูกบาศก์' onPress={()=> router.navigate("/cal2")}/>
    </View>
    </SafeAreaView>
  )
}