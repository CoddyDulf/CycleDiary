import type { ImageSourcePropType } from 'react-native';

export type TabIconKey = 'cycle' | 'calendar' | 'add' | 'journal' | 'profile';

export type TabIconSource = {
  active?: ImageSourcePropType;
  inactive: ImageSourcePropType;
};

export const Images = {
  background: require('./bg_gradient.png'),
  navbarPill: require('./navbar_pill.png'),
  iconCycle: require('./icon_cycle.png'),
  iconCycleInactive: require('./icon_cycle_unactive.png'),
  iconJournal: require('./icon_journal.png'),
  iconJournalInactive: require('./icon_journal_unactive.png'),
  iconAdd: require('./icon_add.png'),
  iconAddInactive: require('./icon_add_unactive.png'),
  iconCalendar: require('./icon_calendar.png'),
  iconCalendarInactive: require('./icon_calendar_unactive.png'),
  iconProfile: require('./icon_profile.png'),
  iconProfileInactive: require('./icon_profile_unactive.png'),
};

export const TabIconSources: Record<TabIconKey, TabIconSource> = {
  cycle: {
    active: Images.iconCycle,
    inactive: Images.iconCycleInactive,
  },
  calendar: {
    active: Images.iconCalendar,
    inactive: Images.iconCalendarInactive,
  },
  add: {
    active: Images.iconAdd,
    inactive: Images.iconAddInactive,
  },
  journal: {
    active: Images.iconJournal,
    inactive: Images.iconJournalInactive,
  },
  profile: {
    active: Images.iconProfile,
    inactive: Images.iconProfileInactive,
  },
};
