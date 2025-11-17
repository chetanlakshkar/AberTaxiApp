import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';


export default function BookingDetailsScreen({ navigation }){
return (
<View style={styles.container}>
<Text style={styles.title}>Driver on the way</Text>
<Text>Car - Swift | Reg: MH12AB1234</Text>
<TouchableOpacity style={styles.btn} onPress={() => navigation.navigate('Home')}>
<Text style={{color:'#fff'}}>Back to Home</Text>
</TouchableOpacity>
</View>
);
}


const styles = StyleSheet.create({
container:{flex:1, padding:16, justifyContent:'center'},
title:{fontSize:20, marginBottom:8},
btn:{height:50, borderRadius:8, backgroundColor:'#0a84ff', justifyContent:'center', alignItems:'center', marginTop:20}
});