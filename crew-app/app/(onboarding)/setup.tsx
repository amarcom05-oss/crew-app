import { useState } from 'react';
import { Pressable, TextInput, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { C, F } from '@/theme/tokens';
import { SPORT_LIST, SportId } from '@/theme/sports';
import { Screen } from '@/components/Screen';
import { Steps } from '@/components/Steps';
import { Icon } from '@/components/Icon';
import { Ball, IconButton, PillButton, Segmented, T, Toggle } from '@/components/ui';
import { useApp } from '@/store/useApp';
import { AR_FONT, useT } from '@/i18n';
import type { Level } from '@/data/types';

const GYMS = [
  ['Fitness Time · Olaya', '1.2 km · 340 members on Crew', C.ink],
  ['Fitness Time · Al Malqa', '4.8 km · 210 members', C.blue],
  ["Gold's Gym · Hittin", '6.1 km · 150 members', '#9D7BFF'],
  ['Body Masters · Al Yasmin', '7.3 km · 95 members', C.lime],
] as const;
const DAYS_EN = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
const DAYS_AR = ['ح', 'ن', 'ث', 'ر', 'خ', 'ج', 'س'];
const DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const TIMES = [['Morning', '5–9 am'], ['Evening', '5–8 pm'], ['Night', '8 pm–12']] as const;

export default function Setup() {
  const { edit } = useLocalSearchParams<{ edit?: string }>();
  const editing = edit === '1';
  const { t, isRTL } = useT();
  const { me, profile, saveProfile, finishOnboarding, setName } = useApp();
  const [step, setStep] = useState(editing ? 1 : 0);
  const [name, setN] = useState(editing ? me.name : '');
  const [gym, setGym] = useState(Math.max(0, GYMS.findIndex((g) => g[0] === profile.gym)));
  const [sports, setSports] = useState<SportId[]>(profile.sports);
  const [level, setLevel] = useState<Level>(profile.level);
  const [days, setDays] = useState<number[]>(profile.days);
  const [time, setTime] = useState<typeof TIMES[number][0]>(profile.time);

  const last = editing ? 1 : 2;
  const next = () => {
    if (step < last) return setStep(step + 1);
    if (!editing) setName(name);
    saveProfile({ gym: GYMS[gym][0], sports, level, days, time });
    if (editing) return router.back();
    finishOnboarding();
    router.replace('/home');
  };
  const back = () => (step > (editing ? 1 : 0) ? setStep(step - 1) : router.back());
  const toggleSport = (id: SportId) => setSports((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));
  const toggleDay = (d: number) => setDays((s) => (s.includes(d) ? s.filter((x) => x !== d) : [...s, d]));
  const disabled = (step === 0 && name.trim().length < 2) || (step === 1 && sports.length === 0) || (step === 2 && days.length === 0);

  return (
    <Screen bg={C.white} style={{ paddingHorizontal: 22 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <IconButton name={editing ? 'close' : 'back'} label={t('Back')} bg={C.bg} onPress={back} />
        {editing ? <View /> : <Steps step={3} />}
        {editing ? <View style={{ width: 44 }} /> : <T v="small" color={C.mute}>{t('{n} of 3', { n: step + 1 })}</T>}
      </View>

      {step === 0 && (
        <View style={{ marginTop: 26 }}>
          <T v="h1">{t('What should')}</T><T v="h1" color="#A5A8AE">{t('we call you?')}</T>
          <TextInput value={name} onChangeText={setN} placeholder={t('First name')} placeholderTextColor="#B4B7BE" autoCapitalize="words" autoComplete="given-name" maxLength={24}
            accessibilityLabel={t('First name')}
            style={{ marginTop: 18, height: 68, borderRadius: 24, backgroundColor: C.bg, paddingHorizontal: 20, fontFamily: isRTL ? AR_FONT[F.semibold] : F.semibold, fontSize: 22, color: C.ink, textAlign: isRTL ? 'right' : 'left' }} />
          <T v="h3" style={{ marginTop: 26 }}>{t('Which gym is yours?')}</T>
          <View style={{ gap: 10, marginTop: 12 }}>
            {GYMS.map((g, i) => (
              <Pressable key={g[0]} accessibilityRole="radio" accessibilityState={{ selected: gym === i }} onPress={() => setGym(i)}
                style={{ height: 74, borderRadius: 24, borderWidth: 1.5, borderColor: gym === i ? C.ink : C.line, flexDirection: 'row', alignItems: 'center', gap: 14, paddingHorizontal: 14 }}>
                <View style={{ width: 44, height: 44, borderRadius: 16, backgroundColor: g[2] }} />
                <View style={{ flex: 1 }}><T v="label" style={{ fontSize: 16 }}>{t(g[0])}</T><T v="small" color={C.mute}>{t(g[1])}</T></View>
                <View style={{ width: 22, height: 22, borderRadius: 22, borderWidth: 2, borderColor: C.ink, backgroundColor: gym === i ? C.ink : C.white }} />
              </Pressable>
            ))}
          </View>
        </View>
      )}

      {step === 1 && (
        <View style={{ marginTop: 26 }}>
          <T v="h1">{t('What do')}</T><T v="h1" color="#A5A8AE">{t('you play?')}</T>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginTop: 22 }}>
            {SPORT_LIST.map((s) => {
              const on = sports.includes(s.id);
              return (
                <Pressable key={s.id} accessibilityRole="checkbox" accessibilityState={{ checked: on }} onPress={() => toggleSport(s.id)}
                  style={{ width: '48%', height: 64, borderRadius: 22, backgroundColor: on ? C.ink : C.bg, flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 12 }}>
                  <Ball sport={s.id} size={36} />
                  <T v="label" color={on ? C.white : C.ink} style={{ flex: 1 }}>{t(s.label)}</T>
                  {on ? <Icon name="check" color={C.lime} size={18} width={2.6} /> : null}
                </Pressable>
              );
            })}
          </View>
          <T v="small" color={C.mute} style={{ marginTop: 22, marginBottom: 8 }}>{t('Your level')}</T>
          <Segmented options={['Beginner', 'Regular', 'Pro'] as const} value={level} onChange={setLevel} bg={C.bg} />
        </View>
      )}

      {step === 2 && (
        <View style={{ marginTop: 26 }}>
          <T v="h1">{t('When do')}</T><T v="h1" color="#A5A8AE">{t('you train?')}</T>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 22 }}>
            {(isRTL ? DAYS_AR : DAYS_EN).map((d, i) => {
              const on = days.includes(i);
              return (
                <Pressable key={i} accessibilityRole="checkbox" accessibilityLabel={t(DAY_NAMES[i])} accessibilityState={{ checked: on }} onPress={() => toggleDay(i)}
                  style={{ width: 44, height: 56, borderRadius: 18, backgroundColor: on ? C.ink : C.bg, alignItems: 'center', justifyContent: 'center' }}>
                  <T v="label" color={on ? C.white : C.ink} style={{ textAlign: 'center' }}>{d}</T>
                </Pressable>
              );
            })}
          </View>
          <View style={{ gap: 10, marginTop: 18 }}>
            {TIMES.map(([label, range]) => (
              <Pressable key={label} accessibilityRole="radio" accessibilityState={{ selected: time === label }} onPress={() => setTime(label)}
                style={{ height: 64, borderRadius: 22, borderWidth: 1.5, borderColor: time === label ? C.ink : C.line, backgroundColor: time === label ? C.ink : C.white, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 18 }}>
                <T v="label" style={{ fontSize: 16 }} color={time === label ? C.white : C.ink}>{t(label)}</T>
                <T v="small" color={time === label ? '#C9CBD1' : C.mute}>{t(range)}</T>
              </Pressable>
            ))}
          </View>
          <View style={{ marginTop: 14, height: 70, borderRadius: 22, backgroundColor: C.bg, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, gap: 12 }}>
            <View style={{ flex: 1 }}><T v="label">{t('Same-gender matching')}</T><T v="tiny" color={C.mute}>{t('Always on · for everyone')}</T></View>
            <Toggle on locked label={t('Same-gender matching')} />
          </View>
        </View>
      )}

      <View style={{ marginTop: 26 }}>
        <PillButton label={editing ? t('Save') : step < 2 ? t('Next') : t('Find my crew')} tone={step < last ? 'dark' : 'blue'} disabled={disabled} onPress={next} />
      </View>
    </Screen>
  );
}
