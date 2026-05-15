import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function InfoRow({ label, value, noBorder }) {
  return (
    <View style={[styles.row, noBorder && styles.noBorder]}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#efefef',
  },
  noBorder: {
    borderBottomWidth: 0,
  },
  label: {
    fontSize: 14,
    color: '#9b9b9b',
  },
  value: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1d1d1d',
  },
});
