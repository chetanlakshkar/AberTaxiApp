import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  ImageBackground,
  TextInput,
  TouchableOpacity,
  Dimensions,
  StatusBar,
  SafeAreaView,
  Platform,
} from 'react-native';

const { width } = Dimensions.get('window');

// Using the uploaded screenshot as a background/hero image.
// Path from this session: /mnt/data/3662ae3a-a952-4a63-870c-80f238dfe109.png
// The environment will transform this path to a usable URL for preview/testing.
const HERO = { uri: '/mnt/data/3662ae3a-a952-4a63-870c-80f238dfe109.png' };

export default function SignupScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [countryCode, setCountryCode] = useState('+84');

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" translucent backgroundColor="transparent" />

      <ImageBackground source={HERO} resizeMode="cover" style={styles.hero}>
        {/* top area uses the image; nothing else needed here */}
      </ImageBackground>

      <View style={styles.cardWrap}>
        <View style={styles.tabsRow}>
          <Text style={[styles.tabText, styles.tabActive]}>Sign Up</Text>
          <TouchableOpacity onPress={() => navigation.replace('Login')}>
            <Text style={[styles.tabText, styles.tabInactive]}>Sign In</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.formRow}>
          <TextInput
            value={email}
            onChangeText={setEmail}
            placeholder="name@example.com"
            placeholderTextColor="#cfcfcf"
            style={styles.input}
            keyboardType="email-address"
            autoCapitalize="none"
          />

          <View style={styles.phoneRow}>
            <TouchableOpacity style={styles.countryBox}>
              {/* small flag placeholder - you can replace with actual flag image */}
              <View style={styles.flagPlaceholder} />
              <Text style={styles.countryCode}>{countryCode}</Text>
            </TouchableOpacity>

            <TextInput
              value={phone}
              onChangeText={setPhone}
              placeholder="Mobile Number"
              placeholderTextColor="#cfcfcf"
              style={[styles.input, styles.phoneInput]}
              keyboardType="phone-pad"
            />
          </View>

          <TouchableOpacity style={styles.primaryBtn} onPress={() => navigation.replace('VerifyScreen')}>
            <Text style={styles.primaryBtnText}>Sign Up</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.fbBtn} onPress={() => { /* facebook flow */ }}>
            <Text style={styles.fbText}>Connect with Facebook</Text>
          </TouchableOpacity>

          <Text style={styles.termsText} numberOfLines={2}>
            By clicking start, you agree to our Terms and Conditions
          </Text>
        </View>
      </View>

      <View style={styles.bottomIndicator}>
        <View style={styles.homeIndicator} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#f6f6f6' },
  hero: {
    width: '100%',
    height: 260,
    backgroundColor: '#41e6c7',
  },

  cardWrap: {
    position: 'absolute',
    left: 18,
    right: 18,
    top: 180,
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 6,
  },

  tabsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },

  tabText: {
    fontSize: 18,
    fontWeight: '700',
  },

  tabActive: {
    color: '#111',
  },

  tabInactive: {
    color: '#bfbfbf',
    fontWeight: '600',
  },

  formRow: {
    marginTop: 6,
  },

  input: {
    height: 44,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#f0f0f0',
    backgroundColor: '#fbfbfb',
    paddingHorizontal: 12,
    marginBottom: 12,
    fontSize: 14,
  },

  phoneRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  countryBox: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    height: 44,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#f0f0f0',
    backgroundColor: '#fbfbfb',
    marginRight: 8,
  },

  flagPlaceholder: {
    width: 20,
    height: 14,
    backgroundColor: '#d33',
    borderRadius: 2,
    marginRight: 8,
  },

  countryCode: {
    fontSize: 14,
    fontWeight: '600',
  },

  phoneInput: {
    flex: 1,
  },

  primaryBtn: {
    backgroundColor: '#41e6c7',
    height: 46,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
    marginBottom: 14,
  },

  primaryBtnText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
  },

  fbBtn: {
    backgroundColor: '#2f5fd6',
    height: 46,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
  },

  fbText: {
    color: '#fff',
    fontWeight: '600',
  },

  termsText: {
    textAlign: 'center',
    color: '#999',
    fontSize: 12,
    marginTop: 10,
  },

  bottomIndicator: {
    position: 'absolute',
    bottom: Platform.OS === 'ios' ? 18 : 10,
    left: 0,
    right: 0,
    alignItems: 'center',
  },

  homeIndicator: {
    width: 120,
    height: 6,
    backgroundColor: '#111',
    borderRadius: 6,
  },
});

/*
USAGE:
1) Place this file as src/screens/SignupScreen.js
2) Ensure the screenshot image exists at the exact path used above or replace HERO with a project-local require:
   const HERO = require('../../assets/images/signup-hero.png');
3) Import and add the screen to your navigator.

I built this to match the Figma screenshot you provided: top teal hero with skyline + rounded app icon, centered white card with Sign Up tab, email and phone fields, primary CTA and Facebook CTA.

Tell me next screenshot and I'll build the next screen the same way. */