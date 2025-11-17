import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';


export default function RideRequestScreen({ navigation }){
return (
<View style={styles.container}>
<Text style={styles.title}>Choose ride type</Text>
<TouchableOpacity style={styles.option} onPress={() => navigation.navigate('BookingDetails')}>
<Text>Standard</Text>
<Text>ETA 4 min</Text>
</TouchableOpacity>
<TouchableOpacity style={styles.option} onPress={() => navigation.navigate('BookingDetails')}>
<Text>Premium</Text>
<Text>ETA 2 min</Text>
</TouchableOpacity>
</View>
);
}


const styles = StyleSheet.create({
container:{flex:1, padding:16},
title:{fontSize:22, marginBottom:12},
option:{height:80, borderRadius:12, borderWidth:1, borderColor:'#eee', padding:12, marginBottom:12, justifyContent:'space-between'}
});