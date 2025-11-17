import React, {useState} from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';


export default function LoginScreen({ navigation }){
const [phone, setPhone] = useState('');
return (
<View style={styles.container}>
<Text style={styles.title}>Welcome back</Text>
<TextInput value={phone} onChangeText={setPhone} placeholder="Phone number" keyboardType="phone-pad" style={styles.input} />
<TouchableOpacity style={styles.btn} onPress={() => navigation.replace('Home')}>
<Text style={styles.btnText}>Continue</Text>
</TouchableOpacity>
<TouchableOpacity onPress={() => navigation.navigate('Signup')} style={{marginTop:12}}>
<Text>Create new account</Text>
</TouchableOpacity>
</View>
);
}


const styles = StyleSheet.create({
container:{flex:1, padding:24, justifyContent:'center'},
title:{fontSize:28, fontWeight:'700', marginBottom:24},
input:{height:50, borderWidth:1, borderColor:'#ddd', borderRadius:8, padding:12, marginBottom:12},
btn:{height:50, backgroundColor:'#0a84ff', borderRadius:8, justifyContent:'center', alignItems:'center'},
btnText:{color:'#fff', fontWeight:'600'}
});