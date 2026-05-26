import {
  createBottomTabNavigator,
  type BottomTabBarProps,
} from '@react-navigation/bottom-tabs';
import React from 'react';
import CycleBottomTabBar from '../components/navigation/CycleBottomTabBar';
import CalendarScreen from '../screens/CalendarScreen';
import CycleScreen from '../screens/CycleScreen';
import TabPlaceholderScreen from '../screens/TabPlaceholderScreen';
import type { CycleTabParamList } from './types';

const Tab = createBottomTabNavigator<CycleTabParamList>();

function renderCycleBottomTabBar(props: BottomTabBarProps) {
  return <CycleBottomTabBar {...props} />;
}

function AddScreen() {
  return <TabPlaceholderScreen title="Add Entry" />;
}

function JournalScreen() {
  return <TabPlaceholderScreen title="Journal" />;
}

function ProfileScreen() {
  return <TabPlaceholderScreen title="Profile" />;
}

export default function AppTabs() {
  return (
    <Tab.Navigator
      initialRouteName="Cycle"
      tabBar={renderCycleBottomTabBar}
      screenOptions={{
        headerShown: false,
        sceneStyle: {
          backgroundColor: 'transparent',
        },
        tabBarStyle: {
          position: 'absolute',
          backgroundColor: 'transparent',
          borderTopWidth: 0,
          elevation: 0,
        },
      }}>
      <Tab.Screen name="Cycle" component={CycleScreen} />
      <Tab.Screen name="Calendar" component={CalendarScreen} />
      <Tab.Screen name="Add" component={AddScreen} />
      <Tab.Screen name="Journal" component={JournalScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}
