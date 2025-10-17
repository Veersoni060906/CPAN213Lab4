import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import DashboardHeader from '../components/DashboardHeader';
import {
  wp,
  hp,
  spacing,
  getGridColumns,
  listenForOrientationChange,
  getAdaptivePadding,
} from '../utils/responsive';
import { theme } from '../styles/theme';

const DashboardScreen = () => {
  const [columns, setColumns] = useState(getGridColumns());

  useEffect(() => {
    const subscription = listenForOrientationChange(() => {
      setColumns(getGridColumns());
    });
    return () => subscription?.remove();
  }, []);

  const cards = [
    { id: 1, title: 'Analytics', icon: 'chart-line', color: theme.colors.primary.main },
    { id: 2, title: 'Users', icon: 'account-group', color: theme.colors.secondary.main },
    { id: 3, title: 'Messages', icon: 'message-text', color: theme.colors.accent.main },
    { id: 4, title: 'Settings', icon: 'cog', color: '#9b59b6' },
    { id: 5, title: 'Reports', icon: 'file-chart', color: '#f39c12' },
    { id: 6, title: 'Notifications', icon: 'bell', color: '#e67e22' },
  ];

  return (
    <View style={styles.container}>
      <DashboardHeader
        title="Responsive Dashboard"
        onMenuPress={() => console.log('Menu pressed')}
        onProfilePress={() => console.log('Profile pressed')}
      />

      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={[styles.grid, { gap: spacing.sm }]}>
          {cards.map((card) => (
            <TouchableOpacity key={card.id} style={[styles.card, { flexBasis: `${100 / columns - 4}%` }]}>
              <LinearGradient
                colors={[card.color, theme.colors.primary.dark]}
                style={styles.cardGradient}
              >
                <Icon name={card.icon} size={wp('10%')} color="#fff" />
                <Text style={styles.cardTitle}>{card.title}</Text>
              </LinearGradient>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>© 2025 Responsive Dashboard Lab</Text>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background.secondary,
  },
  scrollContainer: {
    padding: getAdaptivePadding(),
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  card: {
    borderRadius: theme.borderRadius.large,
    marginBottom: spacing.md,
    overflow: 'hidden',
    ...theme.shadows.medium,
  },
  cardGradient: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: hp('8%'),
    borderRadius: theme.borderRadius.large,
  },
  cardTitle: {
    color: theme.colors.primary.contrast,
    fontSize: theme.typography.h3,
    fontWeight: 'bold',
    marginTop: spacing.sm,
  },
  footer: {
    marginTop: spacing.lg,
    alignItems: 'center',
    paddingVertical: spacing.md,
  },
  footerText: {
    color: theme.colors.neutral.gray600,
    fontSize: theme.typography.caption,
  },
});

export default DashboardScreen;
