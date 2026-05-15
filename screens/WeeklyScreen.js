import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

const PRAYERS = ['Fajr', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'];

function getWeekDates() {
  const dates = [];
  for (let i = 0; i < 7; i++) {
    const d = new Date();
    d.setDate(d.getDate() + i);
    dates.push(d);
  }
  return dates;
}

function formatDate(date) {
  const dd = String(date.getDate()).padStart(2, '0');
  const mm = String(date.getMonth() + 1).padStart(2, '0');
  const yyyy = date.getFullYear();
  return `${dd}-${mm}-${yyyy}`;
}

function getDayLabel(date) {
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  return days[date.getDay()];
}

function cleanTime(value) {
  return value ? value.split(' ')[0] : '--:--';
}

export default function WeeklyScreen({ city, country, method }) {
  const weekDates = getWeekDates();
  const [selectedIndex, setSelectedIndex] = useState(0);

  const [cache, setCache] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const selectedDate = weekDates[selectedIndex];
  const selectedKey = formatDate(selectedDate);
  const timings = cache[selectedKey] || null;

  useEffect(() => {
    if (!cache[selectedKey]) {
      fetchDay(selectedDate);
    }
  }, [selectedIndex, city, country, method]);

  useEffect(() => {
    setCache({});
  }, [city, country, method]);

  async function fetchDay(date) {
    setLoading(true);
    setError('');

    const key = formatDate(date);
    const url =
      `https://api.aladhan.com/v1/timingsByCity/${key}` +
      `?city=${encodeURIComponent(city)}&country=${encodeURIComponent(country)}&method=${method}`;

    try {
      const response = await fetch(url);
      const json = await response.json();

      if (json.code !== 200) {
        setError('Could not load prayer times for this city.');
        setLoading(false);
        return;
      }

      const times = {};
      PRAYERS.forEach((p) => {
        times[p] = cleanTime(json.data.timings[p]);
      });

      setCache((prev) => ({ ...prev, [key]: times }));
    } catch (e) {
      setError('Failed to connect to Aladhan API.');
    }

    setLoading(false);
  }

  return (
    <View style={styles.container}>
      <View style={styles.inner}>
        <Text style={styles.sectionTitle}>THIS WEEK</Text>
        <Text style={styles.cityLabel}>{city}, {country}</Text>

        <FlatList
          data={weekDates}
          horizontal
          showsHorizontalScrollIndicator={false}
          keyExtractor={(_, i) => String(i)}
          contentContainerStyle={styles.dayList}
          renderItem={({ item, index }) => (
            <TouchableOpacity
              style={[
                styles.dayButton,
                index === selectedIndex && styles.dayButtonActive,
              ]}
              onPress={() => setSelectedIndex(index)}
            >
              <Text
                style={[
                  styles.dayText,
                  index === selectedIndex && styles.dayTextActive,
                ]}
              >
                {getDayLabel(item)}
              </Text>
              <Text
                style={[
                  styles.dayNum,
                  index === selectedIndex && styles.dayNumActive,
                ]}
              >
                {item.getDate()}
              </Text>
            </TouchableOpacity>
          )}
        />

        {/* Content area */}
        {loading && (
          <View style={styles.centerBox}>
            <ActivityIndicator size="large" color="#1d1d1d" />
            <Text style={styles.helperText}>Loading prayer times...</Text>
          </View>
        )}

        {!loading && error ? (
          <View style={styles.errorBox}>
            <Text style={styles.errorText}>{error}</Text>
          </View>
        ) : null}

        {!loading && !error && timings && (
          <FlatList
            data={PRAYERS}
            keyExtractor={(item) => item}
            scrollEnabled={false}
            renderItem={({ item }) => (
              <View style={styles.card}>
                <Text style={styles.prayerName}>{item}</Text>
                <Text style={styles.prayerTime}>{timings[item]}</Text>
              </View>
            )}
          />
        )}
      </View>
    </View>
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
  sectionTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: '#a0a0a0',
    letterSpacing: 0.8,
    marginBottom: 4,
  },
  cityLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1d1d1d',
    marginBottom: 12,
  },
  dayList: {
    paddingBottom: 14,
  },
  dayButton: {
    minWidth: 44,
    height: 52,
    borderWidth: 1,
    borderColor: '#ebebeb',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
    backgroundColor: '#ffffff',
    paddingHorizontal: 6,
  },
  dayButtonActive: {
    borderColor: '#1d1d1d',
    borderWidth: 2,
    backgroundColor: '#1d1d1d',
  },
  dayText: {
    fontSize: 11,
    color: '#b0b0b0',
    fontWeight: '500',
  },
  dayTextActive: {
    color: '#ffffff',
    fontWeight: '700',
  },
  dayNum: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1d1d1d',
    marginTop: 2,
  },
  dayNumActive: {
    color: '#ffffff',
  },
  centerBox: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 50,
  },
  helperText: {
    marginTop: 10,
    color: '#7f7f7f',
  },
  errorBox: {
    backgroundColor: '#fff0f0',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#f0d8d8',
  },
  errorText: {
    color: '#b23b3b',
    textAlign: 'center',
    fontSize: 15,
  },
  card: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#e5e5e5',
    borderRadius: 18,
    paddingHorizontal: 18,
    paddingVertical: 16,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  prayerName: {
    fontSize: 16,
    color: '#1d1d1d',
    fontWeight: '600',
  },
  prayerTime: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1d1d1d',
  },
});
