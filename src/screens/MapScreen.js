import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
// import MapView, { Marker } from 'react-native-maps';


export default function MapScreen(){
return (
<View style={styles.container}>
<Text style={{textAlign: 'center', marginTop: 50}}>
    Map temporarily disabled
  </Text>
{/* <MapView style={styles.map} initialRegion={{latitude:37.78825, longitude:-122.4324, latitudeDelta:0.012, longitudeDelta:0.012}} /> */}
</View>
);
}


const styles = StyleSheet.create({
container:{flex:1},
map:{flex:1}
});