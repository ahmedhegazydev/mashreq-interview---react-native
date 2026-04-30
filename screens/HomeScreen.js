import { ScrollView, StyleSheet, Text, View } from 'react-native';

import ChallengeCard from '../components/ChallengeCard';
import { PracticeScreens } from '../types';
import { colors, radii } from '../theme';

const challenges = [
  {
    screen: PracticeScreens.auth,
    eyebrow: 'Exercise 01',
    title: 'Reusable auth validation',
    description:
      'Practice the original SignIn and SignUp task with shared inputs, clear form validation, and a success state.',
    meta: ['React state', 'Validation', 'Component reuse'],
  },
  {
    screen: PracticeScreens.otp,
    eyebrow: 'Exercise 02',
    title: 'OTP timer flow',
    description:
      'Build the 60-second resend experience with disabled state handling and a clean submit path.',
    meta: ['Timers', 'Disabled states', 'Expo Snack'],
  },
  {
    screen: PracticeScreens.todo,
    eyebrow: 'Exercise 03',
    title: 'Todo CRUD challenge',
    description:
      'Add, update, delete, and strike through completed rows with a flow that is easy to explain live.',
    meta: ['CRUD', 'State updates', 'Interview clarity'],
  },
  {
    screen: PracticeScreens.photos,
    eyebrow: 'Exercise 04',
    title: 'Photo browser task',
    description:
      'Fetch, cache, debounce search, persist favorites, and open a simple details view for the selected item.',
    meta: ['AsyncStorage', 'FlatList', 'API handling'],
  },
];

const theoryTopics = [
  'Promises and Promise.allSettled',
  'useRef and useImperativeHandle',
  'React.memo and render control',
  'TypeScript generics, type vs interface',
  'Redux basics and state flow',
  'Microfrontend, monorepo, module federation',
  'CI/CD and React Native upgrades',
];

const HomeScreen = ({ onOpenScreen }) => {
  return (
    <ScrollView
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}>
      <View style={styles.heroCard}>
        <Text style={styles.heroEyebrow}>Mashreq interview prep</Text>
        <Text style={styles.heroTitle}>Practice the patterns that keep repeating.</Text>
        <Text style={styles.heroBody}>
          Your notes point to a mix of JavaScript fundamentals, React basics,
          explanation quality, and one compact live-coding task. This app turns
          those into repeatable drills.
        </Text>
      </View>

      <Text style={styles.sectionLabel}>Live coding drills</Text>
      {challenges.map((challenge) => (
        <ChallengeCard
          description={challenge.description}
          eyebrow={challenge.eyebrow}
          key={challenge.screen}
          meta={challenge.meta}
          onPress={() => {
            onOpenScreen(challenge.screen);
          }}
          title={challenge.title}
        />
      ))}

      <View style={styles.notesCard}>
        <Text style={styles.notesTitle}>Theory topics to rehearse out loud</Text>
        <View style={styles.topicWrap}>
          {theoryTopics.map((topic) => (
            <View key={topic} style={styles.topicChip}>
              <Text style={styles.topicText}>{topic}</Text>
            </View>
          ))}
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 40,
  },
  heroCard: {
    borderRadius: radii.lg,
    backgroundColor: '#FFFFFF',
    padding: 24,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: colors.border,
  },
  heroEyebrow: {
    color: colors.accent,
    fontSize: 13,
    fontWeight: '800',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  heroTitle: {
    marginTop: 8,
    color: colors.text,
    fontSize: 32,
    fontWeight: '900',
    lineHeight: 38,
  },
  heroBody: {
    marginTop: 12,
    color: colors.textMuted,
    fontSize: 16,
    lineHeight: 24,
  },
  sectionLabel: {
    marginBottom: 12,
    color: colors.text,
    fontSize: 18,
    fontWeight: '800',
  },
  notesCard: {
    borderRadius: radii.lg,
    backgroundColor: colors.surfaceSoft,
    padding: 20,
    marginTop: 6,
    borderWidth: 1,
    borderColor: colors.border,
  },
  notesTitle: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '800',
  },
  topicWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 14,
  },
  topicChip: {
    borderRadius: radii.pill,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginRight: 8,
    marginBottom: 8,
  },
  topicText: {
    color: colors.text,
    fontSize: 13,
    fontWeight: '700',
  },
});

export default HomeScreen;
