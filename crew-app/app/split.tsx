import { View } from 'react-native';
import { router } from 'expo-router';
import { C } from '@/theme/tokens';
import { Screen } from '@/components/Screen';
import { Icon } from '@/components/Icon';
import { SlideToYalla } from '@/components/SlideToYalla';
import { Avatar, Bar, Float, IconButton, PillButton, T } from '@/components/ui';
import { personById, useApp } from '@/store/useApp';
import { useT } from '@/i18n';

// Split-a-tub: share a supplement tub with your crew. Each member claims a share
// here and pays the gym shop at pickup, so no card payments happen in the app.
export default function Split() {
  const { t } = useT();
  const { split, people, claimSplit } = useApp();
  const share = split.total / split.shares;
  const paid = split.paidBy.length;
  const mine = split.paidBy.includes('me');
  const slots = Array.from({ length: split.shares }, (_, i) => split.paidBy[i]);

  return (
    <Screen bg={C.blue} light style={{ paddingHorizontal: 16 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
        <IconButton name="back" label={t('Back')} bg="rgba(255,255,255,0.2)" color={C.white} onPress={() => router.back()} />
        <T v="h3" color={C.white}>{t('Split a tub')}</T>
      </View>

      <View style={{ height: 230, alignItems: 'center', justifyContent: 'center' }}>
        <Float>
          <View style={{ alignItems: 'center' }}>
            <View style={{ width: 150, height: 40, borderRadius: 16, backgroundColor: C.lime }} />
            <View style={{ width: 132, height: 150, borderRadius: 32, backgroundColor: C.ink, marginTop: -8, justifyContent: 'center' }}>
              <View style={{ height: 52, backgroundColor: C.white, alignItems: 'center', justifyContent: 'center' }}><T v="h3" style={{ letterSpacing: 2, textAlign: 'center' }}>WHEY</T></View>
            </View>
          </View>
        </Float>
      </View>

      <View style={{ backgroundColor: C.white, borderRadius: 36, padding: 22 }}>
        <T v="h2">{t(split.product)}</T>
        <T v="small" color={C.mute}>{t(split.detail)} · {t('pick up: {place}', { place: t(split.pickup) })}</T>
        <View style={{ flexDirection: 'row', alignItems: 'flex-end', gap: 8, marginTop: 18 }}>
          <T v="display" style={{ fontSize: 60, lineHeight: 62 }}>{share}</T>
          <T v="label" color={C.mute} style={{ marginBottom: 10 }}>{t('SAR your share · {n} total', { n: split.total })}</T>
        </View>
        <View style={{ marginTop: 14 }}><Bar value={paid / split.shares} color={C.ink} track={C.line} height={12} /></View>
        <View style={{ flexDirection: 'row', gap: 10, marginTop: 14 }}>
          {slots.map((id, i) => {
            const p = id ? personById(people, id) : null;
            return p
              ? <Avatar key={i} name={p.name} initials={p.initials} bg={id === 'me' ? C.lime : p.color} fg={id === 'me' ? C.ink : p.fg} size={46} />
              : <View key={i} style={{ width: 46, height: 46, borderRadius: 46, borderWidth: 1.5, borderStyle: 'dashed', borderColor: '#C9CBD1', alignItems: 'center', justifyContent: 'center' }}><Icon name="plus" size={16} color={C.mute} /></View>;
          })}
        </View>
        <T v="small" color={C.mute} style={{ marginTop: 12 }}>{t('{a} of {b} shares claimed · {n} SAR left', { a: paid, b: split.shares, n: split.total - paid * share })}</T>
      </View>

      <View style={{ marginTop: 16 }}>
        {mine
          ? <PillButton label={t('Share claimed · back')} tone="lime" icon="check" onPress={() => router.back()} />
          : <SlideToYalla label={t('Slide to claim your share')} fill={C.lime} onComplete={claimSplit} />}
      </View>
      <T v="tiny" color={C.white} style={{ marginTop: 12, opacity: 0.8, textAlign: 'center' }}>{t('You pay {n} SAR at the gym front desk when you pick it up. Your pickup code arrives once all shares are claimed.', { n: share })}</T>
    </Screen>
  );
}
