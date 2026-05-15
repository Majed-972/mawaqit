import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function PrayerCard({
  name,
  time,
  subtitle,
  isNext,
  isDone,
  badgeText,
  onPress,
}) {
  return (
    <TouchableOpacity style={[styles.card, isNext && styles.nextCard]} onPress={onPress}>
      <View>
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.label}>{subtitle}</Text>
      </View>

      <View style={styles.right}>
        <Text style={styles.time}>{time}</Text>
        {badgeText ? (
          <Text
            style={[
              styles.badge,
              isNext && styles.nextBadge,
              isDone && styles.doneBadge,
            ]}
          >
            {badgeText}
          </Text>
        ) : null}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 18,
    paddingHorizontal: 18,
    paddingVertical: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#e3e3e3',
  },
  nextCard: {
    borderWidth: 3,
    borderColor: '#232323',
  },
  name: {
    fontSize: 17,
    fontWeight: '600',
    color: '#1d1d1d',
  },
  label: {
    fontSize: 13,
    color: '#8d8d8d',
    marginTop: 6,
  },
  right: {
    alignItems: 'flex-end',
  },
  time: {
    fontSize: 17,
    fontWeight: '700',
    color: '#1d1d1d',
  },
  badge: {
    backgroundColor: '#ffffff',
    color: '#232323',
    fontSize: 10,
    fontWeight: '700',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
    marginTop: 6,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#d1d1d1',
  },
  nextBadge: {
    borderColor: '#232323',
  },
  doneBadge: {
    color: '#7b7b7b',
    borderColor: '#d8d8d8',
  },
});
