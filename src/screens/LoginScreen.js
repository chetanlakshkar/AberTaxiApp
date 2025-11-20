import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';


export default function LoginScreen({ navigation }){
return (
<View style={styles.container}>
<Text style={styles.title}>Login</Text>


<TouchableOpacity style={styles.btn} onPress={() => navigation.replace('Home')}>
<Text style={styles.btnText}>Continue to Home</Text>
</TouchableOpacity>
</View>
);
}


const styles = StyleSheet.create({
container:{ flex:1, alignItems:'center', justifyContent:'center', backgroundColor:'#fff' },
title:{ fontSize:26, fontWeight:'700', marginBottom:20 },
btn:{ backgroundColor:'#0a84ff', paddingHorizontal:20, paddingVertical:12, borderRadius:10 },
btnText:{ color:'#fff', fontSize:16, fontWeight:'600' }
});