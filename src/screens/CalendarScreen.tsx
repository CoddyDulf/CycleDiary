import React, { useMemo } from 'react';
import {
  Image,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Images } from '../assets/images';
import { colors } from '../theme/colors';
import { sizes } from '../theme/tokens';

type CalendarDay = {
  day: string;
  tone?: 'period' | 'soft' | 'fertile' | 'today';
};

type SymptomTile = {
  label: string;
  detail: string;
  tone: 'rose' | 'peach' | 'blue' | 'gold';
};

const calendarDays: CalendarDay[] = [
  { day: '' },
  { day: '' },
  { day: '1' },
  { day: '2', tone: 'today' },
  { day: '3' },
  { day: '4', tone: 'period' },
  { day: '5', tone: 'period' },
  { day: '6' },
  { day: '7' },
  { day: '8' },
  { day: '9' },
  { day: '10' },
  { day: '11', tone: 'soft' },
  { day: '12', tone: 'soft' },
  { day: '13', tone: 'period' },
  { day: '14', tone: 'period' },
  { day: '15', tone: 'soft' },
  { day: '16', tone: 'soft' },
  { day: '17', tone: 'soft' },
  { day: '18', tone: 'fertile' },
  { day: '19', tone: 'fertile' },
  { day: '20' },
  { day: '21' },
  { day: '22' },
  { day: '23' },
  { day: '24' },
  { day: '25', tone: 'fertile' },
  { day: '26', tone: 'fertile' },
  { day: '27' },
  { day: '28' },
  { day: '29' },
  { day: '30' },
  { day: '31' },
  { day: '' },
  { day: '' },
];

const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

const symptomTiles: SymptomTile[] = [
  { label: 'Flow', detail: 'Light', tone: 'rose' },
  { label: 'Cramp', detail: 'Soft', tone: 'peach' },
  { label: 'Mood', detail: 'Calm', tone: 'blue' },
  { label: 'Energy', detail: 'Steady', tone: 'gold' },
];

function getGreeting() {
  const hour = new Date().getHours();

  if (hour < 12) {
    return 'Good morning';
  }

  if (hour < 18) {
    return 'Good afternoon';
  }

  return 'Good evening';
}

export default function CalendarScreen() {
  const insets = useSafeAreaInsets();
  const greeting = useMemo(() => getGreeting(), []);

  return (
    <View style={styles.container}>
      <Image
        source={Images.background}
        style={StyleSheet.absoluteFill}
        resizeMode="cover"
      />
      <ScrollView
        bounces
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.content,
          {
            paddingTop: insets.top + 26,
            paddingBottom: sizes.tabBarBaseHeight + insets.bottom + 28,
          },
        ]}>
        <Text style={styles.greeting}>{greeting}</Text>

        <View style={[styles.card, styles.calendarCard]}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardTitle}>May 2024</Text>
            <Text style={styles.phaseLabel}>Luteal Phase</Text>
          </View>
          <View style={styles.weekdayRow}>
            {weekdays.map(weekday => (
              <Text key={weekday} style={styles.weekday}>
                {weekday}
              </Text>
            ))}
          </View>
          <View style={styles.calendarGrid}>
            {calendarDays.map((item, index) => (
              <View key={`${item.day}-${index}`} style={styles.dayCell}>
                {item.day ? (
                  <View
                    style={[
                      styles.dayMarker,
                      item.tone === 'period' && styles.periodDay,
                      item.tone === 'soft' && styles.softDay,
                      item.tone === 'fertile' && styles.fertileDay,
                      item.tone === 'today' && styles.todayDay,
                    ]}>
                    <Text
                      style={[
                        styles.dayText,
                        item.tone === 'period' && styles.lightDayText,
                      ]}>
                      {item.day}
                    </Text>
                  </View>
                ) : null}
              </View>
            ))}
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Quick Symptom Log</Text>
          <View style={styles.symptomRow}>
            {symptomTiles.map(item => (
              <View key={item.label} style={styles.symptomItem}>
                <View style={[styles.symptomIcon, styles[item.tone]]}>
                  <Text style={styles.symptomInitial}>{item.label[0]}</Text>
                </View>
                <Text style={styles.symptomLabel}>{item.label}</Text>
                <Text style={styles.symptomDetail}>{item.detail}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={[styles.card, styles.reflectionCard]}>
          <View style={styles.reflectionIllustration}>
            <View style={styles.sunsetCircle} />
          </View>
          <View style={styles.reflectionCopy}>
            <Text style={styles.sectionTitle}>Reflection Prompt</Text>
            <Text style={styles.bodyText}>
              How is your energy today? Take a quiet moment to connect.
            </Text>
            <View style={styles.thoughtInput}>
              <Text style={styles.thoughtText}>Write a thought...</Text>
            </View>
          </View>
        </View>

        <View style={[styles.card, styles.insightCard]}>
          <View style={styles.leafBadge}>
            <View style={styles.leafLine} />
          </View>
          <View style={styles.insightCopy}>
            <Text style={styles.sectionTitle}>Wellness Insight</Text>
            <Text style={styles.bodyText}>
              During this phase, prioritize gentle movement and nourishing
              meals.
            </Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    paddingHorizontal: 22,
  },
  greeting: {
    color: '#6B3324',
    fontFamily: Platform.select({
      ios: 'Georgia',
      android: 'serif',
      default: undefined,
    }),
    fontSize: 32,
    fontWeight: '600',
    letterSpacing: 0,
    lineHeight: 38,
    marginBottom: 18,
  },
  card: {
    backgroundColor: 'rgba(255, 250, 242, 0.88)',
    borderColor: 'rgba(174, 124, 94, 0.12)',
    borderRadius: 25,
    borderWidth: StyleSheet.hairlineWidth,
    marginBottom: 14,
    padding: 16,
    shadowColor: '#AA7358',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.11,
    shadowRadius: 24,
    elevation: 5,
  },
  calendarCard: {
    paddingBottom: 18,
  },
  cardHeader: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  cardTitle: {
    color: '#3D2019',
    fontSize: 20,
    fontWeight: '500',
    lineHeight: 24,
  },
  phaseLabel: {
    color: '#4A241C',
    fontSize: 17,
    fontWeight: '400',
    lineHeight: 21,
  },
  weekdayRow: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  weekday: {
    color: '#3F231B',
    flex: 1,
    fontSize: 13,
    fontWeight: '500',
    textAlign: 'center',
  },
  calendarGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    rowGap: 8,
  },
  dayCell: {
    alignItems: 'center',
    height: 25,
    justifyContent: 'center',
    width: '14.2857%',
  },
  dayMarker: {
    alignItems: 'center',
    borderRadius: 14,
    height: 25,
    justifyContent: 'center',
    minWidth: 32,
    paddingHorizontal: 8,
  },
  periodDay: {
    backgroundColor: '#D48961',
  },
  softDay: {
    backgroundColor: '#EBCDBB',
  },
  fertileDay: {
    backgroundColor: '#B9C8A8',
  },
  todayDay: {
    borderColor: '#C9A25A',
    borderWidth: 2,
  },
  dayText: {
    color: '#402018',
    fontSize: 16,
    fontWeight: '400',
    lineHeight: 20,
  },
  lightDayText: {
    color: '#FFF8F0',
  },
  sectionTitle: {
    color: '#3D2019',
    fontSize: 20,
    fontWeight: '500',
    lineHeight: 24,
    textAlign: 'center',
  },
  symptomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 12,
  },
  symptomItem: {
    alignItems: 'center',
    flex: 1,
  },
  symptomIcon: {
    alignItems: 'center',
    borderRadius: 16,
    height: 58,
    justifyContent: 'center',
    marginBottom: 7,
    width: 58,
  },
  symptomInitial: {
    color: '#7A4638',
    fontSize: 22,
    fontWeight: '500',
  },
  rose: {
    backgroundColor: '#E9BBA3',
  },
  peach: {
    backgroundColor: '#F4D2BD',
  },
  blue: {
    backgroundColor: '#B7C7CD',
  },
  gold: {
    backgroundColor: '#F3DCA7',
  },
  symptomLabel: {
    color: '#3D2019',
    fontSize: 13,
    fontWeight: '500',
    lineHeight: 17,
  },
  symptomDetail: {
    color: colors.textMuted,
    fontSize: 11,
    lineHeight: 15,
  },
  reflectionCard: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 14,
  },
  reflectionIllustration: {
    alignItems: 'center',
    backgroundColor: '#E8D9C7',
    borderRadius: 36,
    height: 72,
    justifyContent: 'center',
    overflow: 'hidden',
    width: 72,
  },
  sunsetCircle: {
    backgroundColor: '#D99B7B',
    borderRadius: 26,
    height: 52,
    opacity: 0.72,
    width: 52,
  },
  reflectionCopy: {
    flex: 1,
  },
  bodyText: {
    color: '#3D2019',
    fontSize: 15,
    lineHeight: 20,
    marginTop: 5,
  },
  thoughtInput: {
    backgroundColor: '#EEE2D1',
    borderRadius: 18,
    height: 38,
    justifyContent: 'center',
    marginTop: 12,
    paddingHorizontal: 15,
  },
  thoughtText: {
    color: '#8F7568',
    fontSize: 15,
    lineHeight: 19,
  },
  insightCard: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 14,
  },
  leafBadge: {
    alignItems: 'center',
    backgroundColor: '#E9DFCF',
    borderRadius: 15,
    height: 56,
    justifyContent: 'center',
    width: 56,
  },
  leafLine: {
    backgroundColor: '#7D8962',
    borderRadius: 4,
    height: 33,
    transform: [{ rotate: '-16deg' }],
    width: 7,
  },
  insightCopy: {
    flex: 1,
  },
});
