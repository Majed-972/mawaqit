import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import InfoRow from '../components/InfoRow';
import info from '../data/info.json';

export default function AboutScreen() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.inner}>
        <View style={styles.logoCircle}>
          <Text style={styles.logoLetter}>M</Text>
        </View>

        <Text style={styles.appName}>{info.appName}</Text>
        <Text style={styles.version}>Version {info.version}</Text>

        <View style={styles.line} />
        <Text style={styles.sectionTitle}>APP INFO</Text>
        <View style={styles.card}>
          <InfoRow label="Developer" value={info.developer} />
          <InfoRow label="Course" value={info.course} />
          <InfoRow label="Year" value={info.year} noBorder />
        </View>

        <View style={styles.line} />
        <Text style={styles.sectionTitle}>DATA SOURCE</Text>
        <View style={styles.card}>
          <Text style={styles.sourceText}>{info.dataSource}</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    padding: 16,
  },
  inner: {
    width: '100%',
    maxWidth: 430,
    alignSelf: 'center',
  },
  logoCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 2.2,
    borderColor: '#1d1d1d',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    marginTop: 20,
    marginBottom: 12,
  },
  logoLetter: {
    fontSize: 36,
    fontWeight: '700',
    color: '#1d1d1d',
  },
  appName: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1d1d1d',
    textAlign: 'center',
  },
  version: {
    fontSize: 14,
    color: '#9b9b9b',
    textAlign: 'center',
    marginTop: 4,
  },
  line: {
    height: 1,
    backgroundColor: '#efefef',
    marginTop: 18,
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: '#a0a0a0',
    letterSpacing: 0.8,
    marginBottom: 8,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    paddingHorizontal: 2,
  },
  sourceText: {
    fontSize: 14,
    color: '#8d8d8d',
    lineHeight: 24,
  },
});
