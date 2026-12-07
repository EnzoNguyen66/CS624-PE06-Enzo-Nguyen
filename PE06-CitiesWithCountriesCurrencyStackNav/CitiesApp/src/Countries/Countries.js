import React from 'react';
import {View,Text,StyleSheet,ScrollView,TouchableOpacity,} from 'react-native';

import CenterMessage from '../components/CenterMessage';
import { colors } from '../theme';

class Countries extends React.Component {
  render() {
    const { countries, navigation } = this.props;

    return (
      <ScrollView contentContainerStyle={!countries.length && { flex: 1 }}>
        <View style={!countries.length && { flex: 1, justifyContent: 'center' }}>
          {!countries.length && (
            <CenterMessage message="No saved countries!" />
          )}

          {countries.map((item, index) => (
            <TouchableOpacity
              style={styles.countryContainer}
              key={index}
              onPress={() => navigation.navigate('Country', { country: item })}
            >
              <Text style={styles.country}>{item.country}</Text>
              <Text style={styles.currency}>{item.currency}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    );
  }
}

const styles = StyleSheet.create({
  countryContainer: {
    padding: 10,
    borderBottomWidth: 2,
    borderBottomColor: colors.primary,
  },
  country: {
    fontSize: 20,
  },
  currency: {
    color: 'rgba(0, 0, 0, .5)',
  },
});

export default Countries;