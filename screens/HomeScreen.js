import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import PrayerCard from '../components/PrayerCard';

const PRAYERS = ['Fajr', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'];

const PRAYER_TEXT = {
  Fajr: 'Dawn prayer',
  Dhuhr: 'Midday prayer',
  Asr: 'Afternoon prayer',
  Maghrib: 'Sunset prayer',
  Isha: 'Night prayer',
};

export default function HomeScreen({ city, country, method }) {
  const navigation = useNavigation();
  const [prayers, setPrayers] = useState([]);
  const [today, setToday] = useState('');
  const [nextPrayer, setNextPrayer] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    getPrayerTimes();
  }, [city, country, method]);

  async function getPrayerTimes() {
    setLoading(true);
    setError('');

    try {
      const url =
        `https://api.aladhan.com/v1/timingsByCity?city=${encodeURIComponent(city)}` +
        `&country=${encodeURIComponent(country)}&method=${method}`;

      const response = await fetch(url);
      const json = await response.json();

      if (json.code !== 200) {
        setError('Could not load prayer times for this city.');
        setPrayers([]);
        setLoading(false);
        return;
      }

      const list = PRAYERS.map((name, index) => ({
        name,
        time: cleanTime(json.data.timings[name]),
        subtitle: PRAYER_TEXT[name],
        endTime: cleanTime(
          index === PRAYERS.length - 1
            ? json.data.timings[PRAYERS[0]]
            : json.data.timings[PRAYERS[index + 1]]
        ),
      }));

      setPrayers(list);
      setToday(json.data.date.readable);
      setNextPrayer(findNextPrayer(list));
    } catch (e) {
      setError('Failed to connect to Aladhan API.');
      setPrayers([]);
    }

    setLoading(false);
  }

  function cleanTime(value) {
    return value.split(' ')[0];
  }

  function findNextPrayer(list) {
    const nowMinutes = getNowMinutes();

    for (let i = 0; i < list.length; i++) {
      if (getPrayerMinutes(list[i].time) > nowMinutes) {
        return list[i].name;
      }
    }

    return 'Fajr';
  }

  function getNowMinutes() {
    const now = new Date();
    return now.getHours() * 60 + now.getMinutes();
  }

  function getPrayerMinutes(time) {
    const [hour, minute] = time.split(':').map(Number);
    return hour * 60 + minute;
  }

  function getDayName() {
    const days = [
      'Sunday',
      'Monday',
      'Tuesday',
      'Wednesday',
      'Thursday',
      'Friday',
      'Saturday',
    ];

    return days[new Date().getDay()];
  }

  function getRemainingText(time) {
    let diff = getPrayerMinutes(time) - getNowMinutes();

    if (diff <= 0) {
      diff += 24 * 60;
    }

    const hours = Math.floor(diff / 60);
    const minutes = diff % 60;

    if (hours > 0 && minutes > 0) {
      return `${hours} hrs ${minutes} mins remaining`;
    }

    if (hours > 0) {
      return `${hours} hrs remaining`;
    }

    return `${minutes} mins remaining`;
  }

  function getCardStatus(item) {
    if (item.name === nextPrayer) {
      return {
        subtitle: getRemainingText(item.time),
        badgeText: 'next',
        isDone: false,
      };
    }

    if (getPrayerMinutes(item.time) <= getNowMinutes()) {
      return {
        subtitle: item.subtitle,
        badgeText: 'done',
        isDone: true,
      };
    }

    return {
      subtitle: item.subtitle,
      badgeText: '',
      isDone: false,
    };
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.inner}>
        <View style={styles.headerRow}>
          <Text style={styles.title}>Mawaqit</Text>
          <Text style={styles.cityText}>{city} {'>'}</Text>
        </View>

        <Text style={styles.dateText}>TODAY - {getDayName().toUpperCase()}</Text>
        <Text style={styles.subDate}>{today || 'Loading date...'}</Text>

        <View style={styles.menuRow}>
          <TouchableOpacity
            style={styles.menuButton}
            onPress={() => navigation.navigate('Settings')}
          >
            <Text style={styles.menuText}>Settings</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.menuButton}
            onPress={() => navigation.navigate('Weekly')}
          >
            <Text style={styles.menuText}>Weekly</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.menuButton}
            onPress={() => navigation.navigate('About')}
          >
            <Text style={styles.menuText}>About</Text>
          </TouchableOpacity>
        </View>

        {loading ? (
          <View style={styles.centerBox}>
            <ActivityIndicator size="large" color="#1d1d1d" />
            <Text style={styles.helperText}>Loading prayer times...</Text>
          </View>
        ) : null}

        {!loading && error ? (
          <View style={styles.errorBox}>
            <Text style={styles.errorText}>{error}</Text>
          </View>
        ) : null}

        {!loading && !error ? (
          <View>
            {prayers.map((item) => {
              const status = getCardStatus(item);

              return (
                <PrayerCard
                  key={item.name}
                  name={item.name}
                  time={item.time}
                  subtitle={status.subtitle}
                  badgeText={status.badgeText}
                  isDone={status.isDone}
                  isNext={item.name === nextPrayer}
                  onPress={() => navigation.navigate('PrayerDetail', item)}
                />
              );
            })}
          </View>
        ) : null}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  content: {
    padding: 16,
    paddingBottom: 30,
  },
  inner: {
    width: '100%',
    maxWidth: 430,
    alignSelf: 'center',
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1d1d1d',
  },
  cityText: {
    fontSize: 15,
    color: '#6f6f6f',
  },
  dateText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#a0a0a0',
    marginTop: 18,
    letterSpacing: 0.8,
  },
  subDate: {
    fontSize: 12,
    color: '#b1b1b1',
    marginTop: 4,
    marginBottom: 16,
  },
  menuRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  menuButton: {
    flex: 1,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#ebebeb',
    borderRadius: 12,
    paddingVertical: 9,
    marginHorizontal: 4,
    alignItems: 'center',
  },
  menuText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#1d1d1d',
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
    backgroundColor: '#ffffff',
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
});
