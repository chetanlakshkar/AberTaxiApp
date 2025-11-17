import React from 'react';
import { View, Text, FlatList } from 'react-native';


const DATA = [{id:'1', from:'Home', to:'Airport', fare:'₹420'}, {id:'2', from:'Office', to:'Mall', fare:'₹160'}];


export default function TripsScreen(){
return (
<View style={{flex:1, padding:16}}>
<FlatList data={DATA} keyExtractor={i=>i.id} renderItem={({item}) => (
<View style={{padding:12, borderBottomWidth:1, borderColor:'#eee'}}>
<Text>{item.from} → {item.to}</Text>
<Text>{item.fare}</Text>
</View>
)} />
</View>
);
}