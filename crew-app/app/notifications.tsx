import { Pressable, View } from 'react-native';
import { router } from 'expo-router';
import { C } from '@/theme/tokens';
import { Screen } from '@/components/Screen';
import { Icon, IconName } from '@/components/Icon';
import { IconButton, T } from '@/components/ui';
import { useApp } from '@/store/useApp';
import { useT } from '@/i18n';

const KIND: Record<string, { icon: IconName; bg: string; fg: string; href: string }> = {
  yalla: { icon: 'arrowUpRight', bg: C.blue, fg: C.white, href: '/session/s-legs' },
  join: { icon: 'crews', bg: C.lime, fg: C.ink, href: '/session/s-padel' },
  split: { icon: 'tub', bg: C.ink, fg: C.white, href: '/split' },
  streak: { icon: 'check', bg: C.white, fg: C.ink, href: '/profile' },
};

export default function Notifications() {
  const { t } = useT();
  const { notices, readAll } = useApp();
  const unread = notices.filter((n) => n.unread).length;
  return (
    <Screen style={{ paddingHorizontal: 16 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <IconButton name="back" label={t('Back')} onPress={() => router.back()} />
        <Pressable accessibilityRole="button" onPress={readAll}><T v="label" color={C.blue}>{t('Mark all read')}</T></Pressable>
      </View>
      <View style={{ flexDirection: 'row', alignItems: 'baseline', gap: 10, marginTop: 18, paddingHorizontal: 4 }}>
        <T v="h1">{t('Updates')}</T>{unread ? <T v="label" color={C.blue}>{t('{n} new', { n: unread })}</T> : null}
      </View>
      <View style={{ gap: 8, marginTop: 14 }}>
        {notices.length === 0 ? <T v="body" color={C.mute} style={{ textAlign: 'center', marginTop: 30 }}>{t('No updates yet.')}</T> : null}
        {notices.map((n) => {
          const k = KIND[n.kind];
          return (
            <Pressable key={n.id} accessibilityRole="button" onPress={() => router.push(k.href as any)}
              style={{ backgroundColor: C.white, borderRadius: 26, padding: 14, flexDirection: 'row', gap: 12, alignItems: 'center' }}>
              <View style={{ width: 46, height: 46, borderRadius: 16, backgroundColor: k.bg, borderWidth: k.bg === C.white ? 1.5 : 0, borderColor: C.line2, alignItems: 'center', justifyContent: 'center' }}><Icon name={k.icon} color={k.fg} size={20} /></View>
              <View style={{ flex: 1 }}><T v="label" style={{ fontSize: 15 }}>{t(n.title)}</T><T v="small" color={C.mute}>{t(n.body)}</T></View>
              <View style={{ alignItems: 'flex-end', gap: 6 }}>
                <T v="tiny" color={C.mute}>{t(n.at)}</T>
                {n.unread ? <View style={{ width: 8, height: 8, borderRadius: 8, backgroundColor: C.blue }} /> : null}
              </View>
            </Pressable>
          );
        })}
      </View>
    </Screen>
  );
}
