import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Dimensions,
  ImageBackground,
  ScrollView,
} from 'react-native';

// Map screenshot for now (replace with real map later)
const MAP_BG = {
    uri: "https://static-maps.yandex.ru/1.x/?ll=-73.9855,40.7484&size=650,450&z=14&l=map"
  };
  
const { width } = Dimensions.get('window');

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" />

      {/* MAP AREA */}
      <ImageBackground source={MAP_BG} style={styles.map} resizeMode="cover">
        {/* profile pic */}
        <TouchableOpacity style={styles.profileBtn}>
          <Image
            source={{ uri: 'https://i.pravatar.cc/100' }}
            style={styles.profileImg}
          />
        </TouchableOpacity>

        {/* center marker */}
        <View style={styles.pinCircle}>
          <View style={styles.pinBtn}>
            <Text style={styles.pinIcon}>➤</Text>
          </View>
        </View>

        {/* small settings/loc icon bottom-right */}
        <TouchableOpacity style={styles.locBtn}>
          <Text style={styles.locIcon}>⚙️</Text>
        </TouchableOpacity>
      </ImageBackground>

      {/* BOTTOM CARD */}
      <View style={styles.bottomCard}>
        <View style={styles.handleBar} />

        <View style={styles.section}>
          <Text style={styles.label}>PICKUP</Text>
          <View style={styles.row}>
            <View style={styles.greenDot} />
            <Text style={styles.place}>My current location</Text>
          </View>
        </View>

        <View style={styles.divider} />

        <View style={styles.section}>
          <Text style={styles.label}>DROP-OFF</Text>
          <View style={styles.row}>
            <View style={styles.redDot} />
            <Text style={styles.place}>105 William St, Chicago, US</Text>
          </View>
        </View>

        {/* SUGGESTED LOCATIONS */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.tagsRow}
        >
          {['University of Washington', 'Woodland Park', 'Husky Stadium'].map(
            (t, i) => (
              <View key={i} style={styles.tag}>
                <Text style={styles.tagText}>{t}</Text>
              </View>
            )
          )}
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#f4f4f4' },

  map: {
    width: '100%',
    height: '56%',
  },

  profileBtn: {
    position: 'absolute',
    top: 20,
    left: 20,
  },
  profileImg: {
    width: 42,
    height: 42,
    borderRadius: 21,
    borderWidth: 2,
    borderColor: '#fff',
  },

  pinCircle: {
    position: 'absolute',
    top: '38%',
    left: width / 2 - 45,
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: 'rgba(65,230,199,0.25)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  pinBtn: {
    width: 55,
    height: 55,
    backgroundColor: '#41e6c7',
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pinIcon: {
    color: '#fff',
    fontSize: 22,
    transform: [{ rotate: '45deg' }],
  },

  locBtn: {
    position: 'absolute',
    right: 20,
    bottom: 20,
    width: 44,
    height: 44,
    backgroundColor: '#fff',
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 6,
  },
  locIcon: { fontSize: 22 },

  bottomCard: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 18,
    paddingBottom: 28,
    elevation: 20,
  },

  handleBar: {
    width: 60,
    height: 5,
    backgroundColor: '#ddd',
    borderRadius: 5,
    alignSelf: 'center',
    marginBottom: 15,
  },

  section: { marginBottom: 15 },
  label: { fontSize: 12, color: '#999', marginBottom: 4 },
  row: { flexDirection: 'row', alignItems: 'center' },

  greenDot: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: '#41e6c7',
    marginRight: 10,
  },
  redDot: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: '#ff4d5c',
    marginRight: 10,
  },

  place: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },

  divider: {
    height: 1,
    backgroundColor: '#eee',
    marginVertical: 10,
  },

  tagsRow: { marginTop: 10 },
  tag: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: '#f1f1f1',
    borderRadius: 20,
    marginRight: 10,
  },
  tagText: {
    color: '#555',
    fontWeight: '500',
  },
});

/*
USAGE:
1) Save as: src/screens/HomeScreen.js
2) Add to navigation: <Stack.Screen name="Home" component={HomeScreen} />
3) Later we replace MAP_BG with real Google/Apple map.

This matches your Figma layout: map top, profile, center marker, location button, bottom pickup/drop card, and suggested chips.
*/
