import React from 'react';
import { TouchableOpacity, StyleSheet, Text } from 'react-native';

export default function FloatingActionButton({ onPress, label }) {
  return (
    <TouchableOpacity style={styles.fab} onPress={onPress}>
      <Text style={styles.label}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  fab: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    backgroundColor: '#0A84FF',
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: 30,
    elevation: 4,
  },
  label: {
    color: '#fff',
    fontWeight: '600',
  },
});
