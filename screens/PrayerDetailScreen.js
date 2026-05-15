import React from 'react';
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';

const PRAYER_INFO = {
  Fajr: {
    description:
      'The pre dawn prayer. It is the first of the five daily prayers and starts the day with worship.',
    sunnah: '2 sunnah rakaat before the obligatory prayer.',
  },
  Dhuhr: {
    description:
      'The midday prayer, performed after the sun passes its highest point in the sky.',
    sunnah: '4 sunnah rakaat before and 2 after the obligatory prayer.',
  },
  Asr: {
    description:
      'The afternoon prayer, one of the most emphasized prayers in Islam. Missing it is strongly discouraged.',
    sunnah: '4 sunnah rakaat before the obligatory prayer.',
  },
  Maghrib: {
    description:
      'The sunset prayer, performed right after sunset. It is short but very important.',
    sunnah: '2 sunnah rakaat after the obligatory prayer.',
  },
  Isha: {
    description:
      'The night prayer, prayed after twilight disappears. It closes the daily worship cycle.',
    sunnah: '2 sunnah rakaat after the obligatory prayer.',
  },
};

const mosqueImage = require('../assets/mosque.jpg');

export default function PrayerDetailScreen({ route }) {
  const { name, time, endTime } = route.params;
  const info = PRAYER_INFO[name];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.inner}>
        <Image source={mosqueImage} style={styles.image} resizeMode="cover" />

        <Text style={styles.prayerName}>{name} Prayer</Text>
        <Text style={styles.timeText}>Today at {time}</Text>

        <View style={styles.line} />
        <Text style={styles.sectionTitle}>SIGNIFICANCE</Text>
        <Text style={styles.bodyText}>{info.description}</Text>

        <View style={styles.line} />
        <Text style={styles.sectionTitle}>SUNNAH RAKAAT</Text>
        <Text style={styles.bodyText}>{info.sunnah}</Text>

        <View style={styles.line} />
        <Text style={styles.sectionTitle}>TIME WINDOW</Text>
        <View style={styles.timeRow}>
          <Text style={styles.timeLabel}>Starts</Text>
          <Text style={styles.timeValue}>{time}</Text>
        </View>
        <View style={styles.timeRow}>
          <Text style={styles.timeLabel}>Ends</Text>
          <Text style={styles.timeValue}>{endTime}</Text>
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
  image: {
    width: '100%',
    height: 120,
    borderRadius: 14,
    marginBottom: 16,
    backgroundColor: '#f2f2f2',
  },
  prayerName: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1d1d1d',
    marginBottom: 4,
  },
  timeText: {
    fontSize: 14,
    color: '#9b9b9b',
    marginBottom: 10,
  },
  line: {
    height: 1,
    backgroundColor: '#efefef',
    marginTop: 16,
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: '#acacac',
    letterSpacing: 0.8,
    marginBottom: 8,
  },
  bodyText: {
    fontSize: 14,
    color: '#6d6d6d',
    lineHeight: 30,
  },
  timeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 6,
  },
  timeLabel: {
    fontSize: 14,
    color: '#9b9b9b',
  },
  timeValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1d1d1d',
  },
});
