import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Image, Animated, Dimensions, StatusBar } from 'react-native';


const { width } = Dimensions.get('window');

export default function SplashScreen({ navigation }) {
const fade = useRef(new Animated.Value(0)).current;
const scale = useRef(new Animated.Value(0.94)).current;


useEffect(() => {
Animated.parallel([
Animated.timing(fade, { toValue: 1, duration: 700, useNativeDriver: true }),
Animated.timing(scale, { toValue: 1, duration: 700, useNativeDriver: true }),
]).start();


const t = setTimeout(() => navigation.replace("Signup"), 1500);
return () => clearTimeout(t);
}, []);


return (
<View style={styles.container}>
<StatusBar backgroundColor="transparent" barStyle="light-content" translucent />


<Animated.View style={[styles.centerBox, { opacity: fade, transform: [{ scale }] }]}>
<View style={styles.iconBox}>
<Image source={""} style={styles.iconImage} resizeMode="contain" />
</View>
<Text style={styles.brandText}>Aber</Text>
</Animated.View>


<View style={styles.skylineWrap} pointerEvents="none">
{/* Optionally add skyline PNG here (or use simple rectangle) */}
<View style={styles.skyline} />
</View>


<View style={styles.bottomBar}>
<View style={styles.homeIndicator} />
</View>
</View>
);
}


const styles = StyleSheet.create({
container: { flex:1, backgroundColor:'#41e6c7', alignItems:'center', justifyContent:'center' },
centerBox: { alignItems:'center', marginTop:-40 },
iconBox: {
width: width * 0.34,
height: width * 0.34,
backgroundColor: 'rgba(255,255,255,0.08)',
borderRadius: 20,
alignItems: 'center',
justifyContent: 'center',
borderWidth:2,
borderColor:'rgba(0,0,0,0.05)'
},
iconImage: { width:'75%', height:'75%', borderRadius:12 },
brandText: { marginTop:10, fontSize:50, fontWeight:'700', color:'#fff', transform:[{translateY:5}] },
skylineWrap:{ position:'absolute', left:0, right:0, bottom:56, height:140, overflow:'hidden', alignItems:'center' },
skyline:{ width:'100%', height:140, backgroundColor:'rgba(255,255,255,0.06)' },
bottomBar:{ position:'absolute', left:0, right:0, bottom:0, height:56, backgroundColor:'#fff', alignItems:'center', justifyContent:'center' },
homeIndicator:{ width:80, height:6, borderRadius:6, backgroundColor:'#c6c6c6' }
});