import React, {useEffect} from 'react';
import { View, Text, StyleSheet } from 'react-native';


export default function SplashScreen({ navigation }){
useEffect(() => {
const t = setTimeout(() => navigation.replace('Login'), 1500);
return () => clearTimeout(t);
}, []);


return (
<View style={styles.container}>
<Text style={styles.title}>Aber Taxi</Text>
<Text style={styles.subtitle}>Drive your way</Text>
</View>
);
}


const styles = StyleSheet.create({
container: {flex:1, justifyContent:'center', alignItems:'center', backgroundColor:'#0a84ff'},
title: {fontSize:34, color:'#fff', fontWeight:'700'},
subtitle:{fontSize:16, color:'#fff', marginTop:8}
});