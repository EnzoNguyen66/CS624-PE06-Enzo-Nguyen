
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

import { colors } from '../theme';

class Country extends React.Component {
  render() {
    const { country } = this.props.route.params;

    return (
      <View style={styles.container}>
        <Text style={styles.country}>{country.country}</Text>
        <Text style={styles.currency}>
          Currency: {country.currency}
        </Text>
      </View>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  country: {
    fontSize: 28,
    color: colors.primary,
    marginBottom: 10,
  },
  currency: {
    fontSize: 20,
    color: 'rgba(0, 0, 0, .5)',
  },
});

export default Country;
