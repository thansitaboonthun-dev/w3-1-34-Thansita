import { View, Text,Button,TextInput } from 'react-native'
import React from 'react'
import { useRouter } from 'expo-router'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useState } from 'react'

export default function App() {

    const router = useRouter()
    const [side,setSide] = useState(0)
    const [area,setArea] = useState(0)
    const [value,setValue] = useState(0)

    function CalSquare() {
         var result = 4 * value
         setArea(result)

    }

  return (
     <SafeAreaView style={{alignItems:'center',top:300,gap:10}} >
      <Text style={{fontSize:40,fontWeight:500}} >เส้นรอบรูปขนมเปียกปูน</Text>
      <Text>เส้นทแยง : {value} = {area}</Text>
      <TextInput
          style={{borderWidth: 1}}
          placeholder='กรอกขนาดของเส้นทแยง'
          onChangeText={(e) => setValue(Number(e)) }
      />
      <View style={{flexDirection:'row',gap:10}} >
      <Button title='คำนวณ' onPress={() => CalSquare()}/>
      <Button title='กลับหน้าหลัก' onPress={() => router.navigate("/")} />
    </View>
    </SafeAreaView>
    
    
  )
}

//4