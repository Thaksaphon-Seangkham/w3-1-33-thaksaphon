import { View, Text, Button } from 'react-native'
import React from 'react'
import { useRouter } from 'expo-router'
import { SafeAreaView } from 'react-native-safe-area-context'

export default function App() {
    const router=useRouter()
  return (
    <SafeAreaView style ={{borderRadius : 20,backgroundColor :"pink",flex :1,justifyContent : "center",padding :40}}>
    <View style={{display:"flex",width:"100%",height:"30%",backgroundColor:"white",padding:20,borderRadius:20}}>
      <View style={{alignItems:"center",padding:15}}>
      <Text style={{fontSize:25,fontWeight:600}}>โปรแกรมคำนวณ</Text>
      </View>
      <Button title='คำนวณพื้นที่สี่เหลี่ยม' onPress={()=> router.navigate("/cal")}/>
      <Button title='คำนวณลูกบาศก์' onPress={()=> router.navigate("/cal2")}/>
    </View>
    </SafeAreaView>
  )
}