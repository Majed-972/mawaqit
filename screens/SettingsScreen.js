import React, { useState } from 'react';
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import cities from '../data/cities.json';

const METHODS = [
  { id: 3, name: 'Muslim World League' },
  { id: 5, name: 'Egyptian Authority' },
  { id: 1, name: 'University of Karachi' },
];

export default function SettingsScreen({
  navigation,
  city,
  country,
  method,
  setCity,
  setCountry,
  setMethod,
}) {
  const currentCity =
    cities.find(
      (item) =>
        item.city.toLowerCase() === city.toLowerCase() &&
        item.country.toLowerCase() === country.toLowerCase()
    ) || null;

  const [cityQuery, setCityQuery] = useState(city);
  const [selectedCity, setSelectedCity] = useState(currentCity);
  const [selectedMethod, setSelectedMethod] = useState(method);
  const [showCityList, setShowCityList] = useState(false);

  const filteredCities = cities.filter((item) => {
    const text = cityQuery.trim().toLowerCase();

    if (!text) {
      return true;
    }

    return (
      item.city.toLowerCase().includes(text) ||
      item.country.toLowerCase().includes(text)
    );
  });

  const isCityValid =
    selectedCity &&
    selectedCity.city.toLowerCase() === cityQuery.trim().toLowerCase();

  function handleCityChange(text) {
    setCityQuery(text);
    setShowCityList(true);

    const exactMatch = cities.find(
      (item) => item.city.toLowerCase() === text.trim().toLowerCase()
    );

    if (exactMatch) {
      setSelectedCity(exactMatch);
    } else {
      setSelectedCity(null);
    }
  }

  function handleSelectCity(item) {
    setCityQuery(item.city);
    setSelectedCity(item);
    setShowCityList(false);
  }

  function handleSubmit() {
    if (!isCityValid) {
      Alert.alert('Choose a city from the available list first');
      return;
    }

    setCity(selectedCity.city);
    setCountry(selectedCity.country);
    setMethod(selectedMethod);
    navigation.goBack();
  }

  return (
    <ScrollView style={styles.container} keyboardShouldPersistTaps="handled">
      <View style={styles.inner}>
        <Text style={styles.label}>YOUR CITY</Text>
        <TextInput
          style={styles.input}
          placeholder="Search city"
          value={cityQuery}
          onChangeText={handleCityChange}
          onFocus={() => setShowCityList(true)}
        />

        <TouchableOpacity
          style={styles.searchButton}
          onPress={() => setShowCityList((prev) => !prev)}
        >
          <Text style={styles.searchButtonText}>
            {showCityList ? 'hide city list' : 'search cities'}
          </Text>
        </TouchableOpacity>

        {showCityList ? (
          <View style={styles.listBox}>
            {filteredCities.length > 0 ? (
              filteredCities.map((item) => (
                <TouchableOpacity
                  key={`${item.city}-${item.country}`}
                  style={styles.cityRow}
                  onPress={() => handleSelectCity(item)}
                >
                  <Text style={styles.cityName}>{item.city}</Text>
                  <Text style={styles.cityCountry}>{item.country}</Text>
                </TouchableOpacity>
              ))
            ) : (
              <Text style={styles.noCityText}>
                No city found. Choose a city from the available list.
              </Text>
            )}
          </View>
        ) : null}

        {!isCityValid && cityQuery.trim() ? (
          <Text style={styles.errorText}>
            This city is not available. Select one city from the list.
          </Text>
        ) : null}

        <Text style={styles.label}>COUNTRY</Text>
        <View style={styles.readonlyBox}>
          <Text style={styles.readonlyText}>
            {selectedCity ? selectedCity.country : 'Select a city first'}
          </Text>
        </View>

        <TouchableOpacity
          style={[styles.button, !isCityValid && styles.buttonDisabled]}
          onPress={handleSubmit}
          disabled={!isCityValid}
        >
          <Text style={styles.buttonText}>fetch prayer times</Text>
        </TouchableOpacity>

        <Text style={styles.label}>CALCULATION METHOD</Text>
        {METHODS.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={styles.methodCard}
            onPress={() => setSelectedMethod(item.id)}
          >
            <Text style={styles.methodText}>{item.name}</Text>
            <View style={styles.radioOuter}>
              {selectedMethod === item.id ? <View style={styles.radioInner} /> : null}
            </View>
          </TouchableOpacity>
        ))}

        <Text style={styles.label}>SAVED CITY</Text>
        <Text style={styles.savedText}>
          {city}, {country}
        </Text>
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
  label: {
    fontSize: 12,
    fontWeight: '700',
    color: '#a0a0a0',
    letterSpacing: 0.8,
    marginTop: 18,
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#dcdcdc',
    borderRadius: 12,
    padding: 12,
    fontSize: 15,
    color: '#1d1d1d',
  },
  searchButton: {
    alignSelf: 'flex-start',
    marginTop: 10,
    marginBottom: 10,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#dcdcdc',
    backgroundColor: '#ffffff',
  },
  searchButtonText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#1d1d1d',
  },
  listBox: {
    borderWidth: 1,
    borderColor: '#e3e3e3',
    borderRadius: 16,
    backgroundColor: '#ffffff',
    overflow: 'hidden',
  },
  cityRow: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#efefef',
  },
  cityName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1d1d1d',
  },
  cityCountry: {
    fontSize: 13,
    color: '#8d8d8d',
    marginTop: 4,
  },
  noCityText: {
    fontSize: 14,
    color: '#8d8d8d',
    padding: 16,
  },
  errorText: {
    fontSize: 13,
    color: '#b23b3b',
    marginTop: 8,
  },
  readonlyBox: {
    borderWidth: 1,
    borderColor: '#e3e3e3',
    borderRadius: 12,
    backgroundColor: '#f9f9f9',
    padding: 12,
  },
  readonlyText: {
    fontSize: 15,
    color: '#5f5f5f',
  },
  button: {
    backgroundColor: '#1e1e1e',
    borderRadius: 12,
    padding: 14,
    alignItems: 'center',
    marginTop: 16,
  },
  buttonDisabled: {
    backgroundColor: '#b8b8b8',
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: '600',
  },
  methodCard: {
    backgroundColor: '#ffffff',
    borderRadius: 18,
    paddingHorizontal: 18,
    paddingVertical: 20,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#e3e3e3',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  methodText: {
    fontSize: 16,
    color: '#1d1d1d',
    fontWeight: '600',
    maxWidth: '80%',
  },
  radioOuter: {
    width: 16,
    height: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#d3d3d3',
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioInner: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#1d1d1d',
  },
  savedText: {
    fontSize: 14,
    color: '#8d8d8d',
  },
});
