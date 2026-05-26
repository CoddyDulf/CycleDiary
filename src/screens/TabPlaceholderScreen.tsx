import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { Images } from '../assets/images';
import { colors } from '../theme/colors';

type TabPlaceholderScreenProps = {
  title: string;
};

export default function TabPlaceholderScreen({
  title,
}: TabPlaceholderScreenProps) {
  return (
    <View style={styles.container}>
      <Image
        source={Images.background}
        style={StyleSheet.absoluteFill}
        resizeMode="cover"
      />
      <View style={styles.content}>
        <Text style={styles.eyebrow}>CycleDiary</Text>
        <Text style={styles.title}>{title}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
  },
  eyebrow: {
    color: colors.textMuted,
    fontSize: 12,
    fontWeight: '500',
    letterSpacing: 0.5,
    marginBottom: 8,
    textTransform: 'uppercase',
  },
  title: {
    color: colors.textPrimary,
    fontSize: 26,
    fontWeight: '600',
    textAlign: 'center',
  },
});
