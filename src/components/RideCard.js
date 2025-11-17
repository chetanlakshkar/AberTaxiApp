import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

export default function RideCard({ name, eta, onPress }) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <Text style={styles.name}>{name}</Text>
      <Text style={styles.eta}>ETA: {eta}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 14,
    borderWidth: 1,
    borderColor: '#eee',
    borderRadius: 8,
    marginBottom: 12,
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
  },
  eta: {
    marginTop: 4,
    color: '#555',
  },
});
