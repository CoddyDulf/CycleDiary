import type { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import React from 'react';
import { ImageBackground, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Images, TabIconSources } from '../../assets/images';
import {
  navigationTabsByRoute,
  type NavigationTabConfig,
} from '../../config/navigationTabs';
import type { CycleTabRouteName } from '../../navigation/types';
import { colors } from '../../theme/colors';
import { radii, shadows, sizes, spacing } from '../../theme/tokens';
import TabBarItem from './TabBarItem';

function isCycleTabRouteName(routeName: string): routeName is CycleTabRouteName {
  return routeName in navigationTabsByRoute;
}

export default function CycleBottomTabBar({
  state,
  descriptors,
  navigation,
}: BottomTabBarProps) {
  const insets = useSafeAreaInsets();

  return (
    <View
      pointerEvents="box-none"
      style={[
        styles.safeArea,
        {
          height: sizes.tabBarBaseHeight + insets.bottom,
          paddingBottom: Math.max(insets.bottom, spacing.tabBarBottomBase),
        },
      ]}>
      <View style={styles.pillShadow}>
        <ImageBackground
          source={Images.navbarPill}
          resizeMode="cover"
          imageStyle={styles.pillImage}
          style={styles.pill}>
          {state.routes.map((route, index) => {
            if (!isCycleTabRouteName(route.name)) {
              return null;
            }

            const tabConfig: NavigationTabConfig =
              navigationTabsByRoute[route.name];
            const descriptor = descriptors[route.key];
            const active = state.index === index;
            const iconSet = TabIconSources[tabConfig.iconKey];
            const iconSource = active
              ? iconSet.inactive
              : iconSet.active ?? iconSet.inactive;

            const onPress = () => {
              const event = navigation.emit({
                type: 'tabPress',
                target: route.key,
                canPreventDefault: true,
              });

              if (!active && !event.defaultPrevented) {
                navigation.navigate(route.name, route.params);
              }
            };

            const onLongPress = () => {
              navigation.emit({
                type: 'tabLongPress',
                target: route.key,
              });
            };

            return (
              <TabBarItem
                key={route.key}
                label={tabConfig.label}
                active={active}
                iconSource={iconSource}
                isCenterAction={tabConfig.isCenterAction}
                accessibilityLabel={descriptor.options.tabBarAccessibilityLabel}
                testID={descriptor.options.tabBarButtonTestID}
                onPress={onPress}
                onLongPress={onLongPress}
              />
            );
          })}
        </ImageBackground>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'flex-start',
    paddingTop: spacing.tabBarTop,
    paddingHorizontal: spacing.tabBarHorizontal,
    backgroundColor: 'transparent',
  },
  pillShadow: {
    height: sizes.tabPillHeight,
    borderRadius: radii.tabPill,
    shadowColor: colors.shadowWarm,
    ...shadows.tabBar,
  },
  pill: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.tabPillHorizontal,
    borderRadius: radii.tabPill,
    overflow: 'hidden',
  },
  pillImage: {
    borderRadius: radii.tabPill,
  },
});
