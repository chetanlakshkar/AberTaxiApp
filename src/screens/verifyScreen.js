import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  ImageBackground,
  Dimensions,
} from 'react-native';

const { width } = Dimensions.get('window');

// Using the screenshot background similar to your design.
// From this conversation: /mnt/data/ca701861-0e9a-469e-878f-2b817b3f37f1.png
const HERO = { uri: '/mnt/data/ca701861-0e9a-469e-878f-2b817b3f37f1.png' };

export default function PhoneVerifyScreen({ navigation }) {
  const [otp, setOtp] = useState(['', '', '', '']);
  const inputs = useRef([]);

  const handleChange = (text, index) => {
    const newOtp = [...otp];
    newOtp[index] = text;
    setOtp(newOtp);

    if (text && index < 3) {
      inputs.current[index + 1].focus();
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor="transparent" />

      <ImageBackground source={HERO} resizeMode="cover" style={styles.hero}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backIcon}>{'<'}</Text>
        </TouchableOpacity>

        <Text style={styles.title}>Phone Verification</Text>
        <Text style={styles.subtitle}>Enter your OTP code here</Text>
      </ImageBackground>

      <View style={styles.body}>
        <View style={styles.otpRow}>
          {otp.map((digit, index) => (
            <TextInput
              key={index}
              ref={(ref) => (inputs.current[index] = ref)}
              maxLength={1}
              keyboardType="number-pad"
              style={styles.otpInput}
              value={digit}
              onChangeText={(text) => handleChange(text, index)}
            />
          ))}
        </View>

        <TouchableOpacity
          style={styles.verifyBtn}
          onPress={() => navigation.replace('Home')}
        >
          <Text style={styles.verifyText}>Verify Now</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  hero: {
    height: 180,
    width: '100%',
    backgroundColor: '#41e6c7',
    paddingTop: 20,
    paddingHorizontal: 20,
    justifyContent: 'flex-start',
  },
  backBtn: {
    marginTop: 10,
    marginBottom: 20,
  },
  backIcon: {
    fontSize: 26,
    color: '#fff',
    fontWeight: '600',
  },
  title: {
    fontSize: 26,
    color: '#fff',
    fontWeight: '700',
  },
  subtitle: {
    fontSize: 14,
    color: '#f1f1f1',
    marginTop: 4,
  },
  body: {
    marginTop: 40,
    paddingHorizontal: 20,
  },
  otpRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  otpInput: {
    width: (width - 80) / 4,
    height: 55,
    borderWidth: 1,
    borderColor: '#dcdcdc',
    borderRadius: 8,
    textAlign: 'center',
    fontSize: 24,
    fontWeight: '700',
    backgroundColor: '#fafafa',
  },
  verifyBtn: {
    backgroundColor: '#41e6c7',
    height: 50,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 40,
  },
  verifyText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
});

/*
USAGE:
1) Save this file as: src/screens/PhoneVerifyScreen.js
2) Replace HERO with a local asset require in actual project:
   const HERO = require('../../assets/images/phone-verify-hero.png');
3) Add this screen to your navigation:
   <Stack.Screen name="PhoneVerify" component={PhoneVerifyScreen} />
4) From Signup page, open it using navigation.navigate('PhoneVerify').

This matches your Figma screenshot: teal header, back arrow, title, subtitle, 4 OTP boxes, and Verify button.

Bhai next screenshot bhej — main next screen bana deta hu. */
