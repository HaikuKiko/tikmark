import { router } from 'expo-router';
import { createElement } from 'react';
import { Platform, StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/button';
import { FooterLinks } from '@/components/footer-links';
import { Screen } from '@/components/screen';
import { ThemedText } from '@/components/themed-text';
import { LANDING_VIDEO_URL, PRODUCT_NAME, PRODUCT_SENTENCE } from '@/constants/product';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

const STEPS = [
  ['Upload a class set:', 'a scanned PDF or phone photos, one page per student.'],
  ['Each page is read and marked:', 'the name from the sheet, every mistake underlined and explained.'],
  ['Copy or share the feedback:', 'work down the corrections on paper, or send a report or PDF.'],
] as const;

/**
 * The landing page for teachers (the main address). The teachers' dashboard
 * is at /dashboard.
 */
export default function LandingRoute() {
  const theme = useTheme();

  return (
    <Screen>
      <View style={styles.header}>
        <ThemedText type="smallBold" style={{ color: theme.accent }}>
          FOR LANGUAGE TEACHERS
        </ThemedText>
        <ThemedText type="title" style={styles.title}>
          {PRODUCT_NAME}
        </ThemedText>
        <ThemedText style={styles.sentence}>{PRODUCT_SENTENCE}</ThemedText>
      </View>

      {LANDING_VIDEO_URL ? <Video url={LANDING_VIDEO_URL} /> : null}

      <View style={styles.steps}>
        {STEPS.map(([bold, rest], i) => (
          <View key={bold} style={styles.step}>
            <View style={[styles.number, { backgroundColor: theme.accent }]}>
              <Text style={styles.numberText}>{i + 1}</Text>
            </View>
            <ThemedText style={styles.stepText}>
              <ThemedText style={{ fontWeight: 700 }}>{bold}</ThemedText> {rest}
            </ThemedText>
          </View>
        ))}
      </View>

      <View style={styles.buttons}>
        <Button label="Teachers: sign in" onPress={() => router.push('/dashboard')} />
        <Button label="Try it on a piece of writing" variant="secondary" onPress={() => router.push('/write')} />
      </View>
      <FooterLinks />
    </Screen>
  );
}

/** The landing video: an .mp4 file, or a YouTube/Vimeo embed link (web only). */
function Video({ url }: { url: string }) {
  if (Platform.OS !== 'web') return null;
  const frame = { width: '100%', aspectRatio: '16 / 9', border: 0, borderRadius: 16, background: '#000' };
  return /\.(mp4|webm|mov)(\?|$)/i.test(url)
    ? createElement('video', { src: url, controls: true, playsInline: true, style: frame })
    : createElement('iframe', {
        src: url,
        style: frame,
        allow: 'autoplay; fullscreen; picture-in-picture',
        allowFullScreen: true,
        title: `${PRODUCT_NAME} in 60 seconds`,
      });
}

const styles = StyleSheet.create({
  header: {
    gap: Spacing.two,
  },
  title: {
    fontSize: 40,
    lineHeight: 48,
  },
  sentence: {
    fontSize: 20,
    lineHeight: 28,
  },
  steps: {
    gap: Spacing.three,
  },
  step: {
    flexDirection: 'row',
    gap: Spacing.three,
    alignItems: 'flex-start',
  },
  number: {
    width: 30,
    height: 30,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  numberText: {
    color: '#fff',
    fontWeight: 800,
    fontSize: 16,
  },
  stepText: {
    flex: 1,
    fontSize: 17,
    lineHeight: 25,
  },
  buttons: {
    gap: Spacing.two,
  },
});
