import { Share } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { useApp, useL } from '@/store';
import { person } from '@/data';
import { Icon } from '@/icons';
import { back, Option, Press, Sheet, T } from '@/ui';

export default function Report() {
  const { tr } = useL();
  const { id } = useLocalSearchParams<{ id?: string }>();
  const p = person(id ?? 'p1');
  const { blocked, set, crew } = useApp();
  const block = () => {
    set({ blocked: [...new Set([...blocked, p.id])], crew: crew.filter((x) => x !== p.id) });
    router.back();
    setTimeout(() => router.navigate('/find'), 60);
  };
  return (
    <Sheet>
      <T size={20} w={600}>{tr(...p.name)}</T>
      <Option icon={<Icon name="share" color="#FFFFFF" />} title={tr('Share profile', 'شارك الملف')} sub={tr('Send to someone in your crew', 'أرسله لأحد في شلّتك')} onPress={() => Share.share({ message: tr(`${p.name[0]} on Crew`, `${p.name[1]} في كرو`) })} />
      <Option danger icon={<Icon name="flag" color="#FFFFFF" />} title={tr('Report', 'بلاغ')} sub={tr('Fake, rude or not same gender', 'حساب وهمي، مزعج، أو مو من نفس الجنس')} onPress={() => { router.back(); setTimeout(() => router.push({ pathname: '/problem', params: { id: p.id } }), 60); }} />
      <Option danger icon={<Icon name="block" color="#FFFFFF" />} title={tr('Block', 'حظر')} sub={tr("They won't see you or message you", 'ما راح يشوفك ولا يراسلك')} onPress={block} />
      <Press onPress={back} style={{ padding: 10 }}><T size={16} w={600} align="center">{tr('Cancel', 'إلغاء')}</T></Press>
    </Sheet>
  );
}
