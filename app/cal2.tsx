import { View, Text, Button,TextInput } from 'react-native'
import React from 'react'
import { useRouter } from 'expo-router'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useState } from 'react'

export default function cal() {
    const router=useRouter()
    const [L, setL] = useState(0)
    const [arae, setArae] = useState(0)

  function calArae (){
var result = L / 1000
    setArae(result)
  }

  return (
    <SafeAreaView style={{gap:10,justifyContent:'center',alignItems:'center',backgroundColor:"pink",padding:20,height:'100%'}}>
    <View style={{display:'flex',justifyContent:'center',alignItems:'center',backgroundColor:'white',width:'90%',height:'50%',gap:20,borderRadius:20}}>
      <View style={{alignItems:'center'}}>
      <Text style={{fontSize:27}}>คำนวณลิตรเป็นลูกบาศก์เมตร</Text>
      <Text style={{fontSize:15}}>กรอกลิตร : {L}, ลิตรเป็นลูกบาศก์เมตร : {arae}</Text>
      </View>

      <TextInput style={{borderWidth: 1, height:'10%',width:'80%'}}
      placeholder='' 
      onChangeText={(e) => setL(Number(e))}/>
      <Button title='คำนวณ' onPress={()=> calArae()} color={"pink"}/>
      <Button title='กลับหน้าหลัก' onPress={()=> router.navigate("/")}/>
      <Button title='คำนวณพื้นที่สี่เหลี่ยม' onPress={()=> router.navigate("/cal")}/>
    </View>
    </SafeAreaView>
  )
}