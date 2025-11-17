import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';


export default function HomeScreen({ navigation }){
return (
<View style={styles.container}>
<View style={styles.header}>
<Text style={styles.title}>Where to?</Text>
</View>


<TouchableOpacity style={styles.quick} 
// onPress={() => navigation.navigate('Map')}
>
<Text>Enter destination</Text>
</TouchableOpacity>


<View style={{flex:1, justifyContent:'flex-end', padding:16}}>
<TouchableOpacity style={styles.rideBtn} onPress={() => navigation.navigate('RideRequest')}>
<Text style={{color:'#fff'}}>Request Ride</Text>
</TouchableOpacity>
</View>
</View>
);
}


const styles = StyleSheet.create({
container:{flex:1, backgroundColor:'#fff'},
header:{padding:24, paddingTop:48},
title:{fontSize:32, fontWeight:'700'},
quick:{height:60, margin:16, borderRadius:8, borderWidth:1, borderColor:'#eee', justifyContent:'center', padding:12},
rideBtn:{height:56, borderRadius:28, backgroundColor:'#ff5a5f', justifyContent:'center', alignItems:'center'}
});