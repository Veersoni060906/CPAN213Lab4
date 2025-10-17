import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StatusBar,
  StyleSheet,
  Platform,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { theme } from '../styles/theme';
import { wp, hp, isTablet, getAdaptivePadding } from '../utils/responsive';

const DashboardHeader = ({ title = 'Dashboard', onMenuPress, onProfilePress }) => {
  return (
    <>
      <StatusBar
        barStyle={Platform.OS === 'ios' ? 'dark-content' : 'light-content'}
        backgroundColor={theme.colors.primary.main}
      />
      <View style={styles.container}>
        <TouchableOpacity style={styles.iconButton} onPress={onMenuPress}>
          <Icon name="menu" size={isTablet() ? wp(6) : wp(7)} color="#fff" />
        </TouchableOpacity>

        <Text style={styles.title}>{title}</Text>

        <TouchableOpacity style={styles.iconButton} onPress={onProfilePress}>
          <Icon name="account-circle" size={isTablet() ? wp(6) : wp(7)} color="#fff" />
        </TouchableOpacity>
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: theme.colors.primary.main,
    paddingHorizontal: getAdaptivePadding(),
    paddingVertical: hp('2%'),
    ...theme.shadows.medium,
  },
  title: {
    color: theme.colors.primary.contrast,
    fontSize: theme.typography.h2,
    fontWeight: 'bold',
    textAlign: 'center',
    flex: 1,
  },
  iconButton: {
    padding: wp('2%'),
  },
});

export default DashboardHeader;
