import { router } from 'expo-router';
import { useL } from '@/store';
import { Icon, SportIcon } from '@/icons';
import { Option, Sheet, T } from '@/ui';

export default function Action() {
  const { tr } = useL();
  const go = (path: '/sports' | '/create' | '/newsplit' | '/newpost') => { router.back(); setTimeout(() => router.push(path), 60); };
  return (
    <Sheet>
      <T size={20} w={600}>{tr('What do you want to do?', 'وش تبي تسوي؟')}</T>
      <Option icon={<SportIcon id="padel" size={22} color="#FFFFFF" />} title={tr('Find a game', 'دوّر لعبة')} sub={tr('Join an open session near you', 'انضم لجلسة قريبة منك')} onPress={() => go('/sports')} />
      <Option icon={<Icon name="cal" color="#FFFFFF" />} title={tr('New session', 'جلسة جديدة')} sub={tr('Book it, invite your crew', 'احجز وادعُ شلّتك')} onPress={() => go('/create')} />
      <Option icon={<Icon name="tub" color="#FFFFFF" />} title={tr('Split a tub', 'قسّم علبة')} sub={tr('Share supplements with your gym', 'تقاسم المكمّلات مع ناس ناديك')} onPress={() => go('/newsplit')} />
      <Option icon={<Icon name="pen" color="#FFFFFF" />} title={tr('New post', 'منشور جديد')} sub={tr('Share a win or a story', 'شارك فوزك أو قصة')} onPress={() => go('/newpost')} />
    </Sheet>
  );
}
