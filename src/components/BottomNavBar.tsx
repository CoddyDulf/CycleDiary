import React from 'react';
import {
  Image,
  ImageStyle,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Images } from '../assets/images';

export type TabName = 'cycle' | 'journal' | 'add' | 'calendar' | 'profile';

interface Tab {
  name: TabName;
  label: string;
  source: number;
}

const TABS: Tab[] = [
  { name: 'cycle',    label: 'Cycle',    source: Images.iconCycle },
  { name: 'journal',  label: 'Journal',  source: Images.iconJournal },
  { name: 'add',      label: 'Add',      source: Images.iconAdd },
  { name: 'calendar', label: 'Calendar', source: Images.iconCalendar },
  { name: 'profile',  label: 'Profile',  source: Images.iconProfile },
];

interface Props {
  activeTab: TabName;
  onTabPress: (tab: TabName) => void;
}

export default function BottomNavBar({ activeTab, onTabPress }: Props) {
  return (
    <View style={styles.pill}>
      {TABS.map(tab => {
        const isAdd = tab.name === 'add';
        const isActive = activeTab === tab.name;

        return (
          <TouchableOpacity
            key={tab.name}
            style={styles.tabItem}
            onPress={() => onTabPress(tab.name)}
            activeOpacity={0.7}
          >
            <View style={[styles.iconWrapper, isAdd && styles.addWrapper]}>
              {isActive && !isAdd && <View style={styles.activeGlow} />}
              <Image
                source={tab.source}
                style={[
                  styles.icon as ImageStyle,
                  isAdd && styles.addIcon as ImageStyle,
                  !isActive && styles.inactive as ImageStyle,
                ]}
                resizeMode="contain"
              />
            </View>
            <Text style={[styles.label, isActive && styles.labelActive]}>
              {tab.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    backgroundColor: '#FAF6F1',
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 10,
    shadowColor: '#C4826A',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.18,
    shadowRadius: 24,
    elevation: 10,
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingBottom: 2,
  },
  iconWrapper: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addWrapper: {
    marginTop: -14,
  },
  activeGlow: {
    position: 'absolute',
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(242, 184, 160, 0.35)',
  },
  icon: {
    width: 26,
    height: 26,
  },
  addIcon: {
    width: 48,
    height: 48,
  },
  inactive: {
    opacity: 0.55,
  },
  label: {
    fontSize: 10,
    marginTop: 3,
    color: '#C4826A',
    opacity: 0.55,
    letterSpacing: 0.2,
    fontWeight: '400',
  },
  labelActive: {
    opacity: 1,
    fontWeight: '500',
  },
});
