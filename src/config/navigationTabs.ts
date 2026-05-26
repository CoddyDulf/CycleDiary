import type { TabIconKey } from '../assets/images';
import type { CycleTabRouteName } from '../navigation/types';

export type NavigationTabConfig = {
  routeName: CycleTabRouteName;
  label: string;
  iconKey: TabIconKey;
  isCenterAction?: boolean;
};

export const navigationTabs: readonly NavigationTabConfig[] = [
  {
    routeName: 'Cycle',
    label: 'Cycle',
    iconKey: 'cycle',
  },
  {
    routeName: 'Calendar',
    label: 'Calendar',
    iconKey: 'calendar',
  },
  {
    routeName: 'Add',
    label: 'Add',
    iconKey: 'add',
    isCenterAction: true,
  },
  {
    routeName: 'Journal',
    label: 'Journal',
    iconKey: 'journal',
  },
  {
    routeName: 'Profile',
    label: 'Profile',
    iconKey: 'profile',
  },
];

export const navigationTabsByRoute = navigationTabs.reduce(
  (tabsByRoute, tab) => ({
    ...tabsByRoute,
    [tab.routeName]: tab,
  }),
  {} as Record<CycleTabRouteName, NavigationTabConfig>,
);
