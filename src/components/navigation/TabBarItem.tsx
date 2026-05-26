import React, { memo } from 'react';
import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
  type ImageSourcePropType,
} from 'react-native';
import { colors } from '../../theme/colors';
import {
  interaction,
  radii,
  sizes,
  spacing,
  typography,
} from '../../theme/tokens';

type TabBarItemProps = {
  label: string;
  active: boolean;
  iconSource: ImageSourcePropType;
  isCenterAction?: boolean;
  accessibilityLabel?: string;
  testID?: string;
  onPress: () => void;
  onLongPress: () => void;
};

function TabBarItem({
  label,
  active,
  iconSource,
  isCenterAction = false,
  accessibilityLabel,
  testID,
  onPress,
  onLongPress,
}: TabBarItemProps) {
  const iconSize = isCenterAction ? sizes.tabIconCenter : sizes.tabIcon;

  return (
    <Pressable
      accessibilityLabel={accessibilityLabel}
      accessibilityRole="tab"
      accessibilityState={active ? { selected: true } : undefined}
      android_ripple={{ color: colors.pressedWarm, borderless: false }}
      hitSlop={4}
      onLongPress={onLongPress}
      onPress={onPress}
      style={({ pressed }) => [
        styles.tab,
        pressed && styles.tabPressed,
        {
          transform: [
            {
              scale: pressed
                ? interaction.tabPressedScale
                : active
                  ? interaction.tabActiveScale
                  : 1,
            },
          ],
        },
      ]}
      testID={testID}
    >
      <View style={styles.iconFrame}>
        <Image
          source={iconSource}
          resizeMode="contain"
          style={[
            styles.icon,
            {
              width: iconSize,
              height: iconSize,
            },
          ]}
        />
      </View>
      <Text
        numberOfLines={1}
        style={[styles.label, active && styles.labelActive]}>
        {label}
      </Text>
    </Pressable>
  );
}

export default memo(TabBarItem);

const styles = StyleSheet.create({
  tab: {
    flex: 1,
    minWidth: sizes.tabMinTouchWidth,
    minHeight: sizes.tabMinTouchHeight,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radii.pressed,
    paddingHorizontal: 3,
  },
  tabPressed: {
    backgroundColor: colors.pressedWarm,
  },
  iconFrame: {
    width: sizes.tabIconFrame,
    height: sizes.tabIconFrame,
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    flexShrink: 0,
  },
  label: {
    marginTop: spacing.iconLabelGap,
    color: colors.textMuted,
    fontSize: typography.tabLabelSize,
    fontWeight: typography.tabLabelWeight,
    lineHeight: typography.tabLabelLineHeight,
    textAlign: 'center',
  },
  labelActive: {
    color: colors.textActive,
    fontWeight: typography.tabLabelActiveWeight,
  },
});
