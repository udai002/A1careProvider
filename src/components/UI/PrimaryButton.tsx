import { View, Text, TouchableOpacity, StyleSheet , ActivityIndicator } from 'react-native'
import React from 'react'
import { COLORS } from '../../utils/COLORS';


interface PrimaryButtonProps {
    title:string ;
    onPress?:()=>void ;
    loading?:boolean ;
    disabled?:boolean;
}

export default function PrimaryButton({title , onPress , disabled , loading}:PrimaryButtonProps) {

  return (
   <TouchableOpacity style={[styles.container  , disabled && styles.diabled ]} onPress={onPress} disabled={loading || disabled}>
   {loading ? <ActivityIndicator color={"white"} size={20}/> : <Text style={styles.buttonText}>
        {title}
    </Text>} 
   </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
    container:{
        backgroundColor:COLORS.healthGreen , 
        padding:20 , 
        textAlign:"center" ,
        justifyContent:"center"   , 
        borderRadius:30 ,
    },
    buttonText:{
        color:"white", 
        fontWeight:"700", 
        textAlign:"center" , 
    } , 
    diabled:{
        opacity:0.6
    }
})