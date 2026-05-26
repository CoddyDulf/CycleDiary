import React, { useState } from 'react';
import { Image, StyleSheet, View } from 'react-native';
import BottomNavBar, { TabName } from '../components/BottomNavBar';
import { Images } from '../assets/images';

export default function HomeScreen() {
  const [activeTab, setActiveTab] = useState<TabName>('cycle');

  return (
    <View style={styles.container}>
      {/* Full-screen gradient background */}
      <Image
        source={Images.background}
        style={StyleSheet.absoluteFillObject}
        resizeMode="cover"
      />

      {/* Content area — empty for now, future cards go here */}
      <View style={styles.content} />

      {/* Floating navbar */}
      <View style={styles.navbarWrapper}>
        <BottomNavBar activeTab={activeTab} onTabPress={setActiveTab} />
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
  },
  navbarWrapper: {
    position: 'absolute',
    bottom: 28,
    left: 20,
    right: 20,
  },
});
