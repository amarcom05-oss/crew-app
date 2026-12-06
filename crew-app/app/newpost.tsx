import { useState } from 'react';
import { TextInput, View } from 'react-native';
import { router } from 'expo-router';
import { useApp, useL } from '@/store';
import { PICKABLE, person } from '@/data';
import { R, useTheme } from '@/theme';
import { SportIcon } from '@/icons';
import { Card, CTA, Label, Pill, Row, Screen, Seg, TopBar, useType } from '@/ui';

export default function NewPost() {
  const { tr } = useL();
  const { c } = useTheme();
  const type = useType();
  const { set, posts, crew, sports } = useApp();
  const [text, setText] = useState('');
  const [sp, setSp] = useState(sports[0] ?? 'padel');
  const [tags, setTags] = useState<string[]>(['p1']);
  const [who, setWho] = useState(0);
  const post = () => {
    set({ posts: [{ id: String(Date.now()), text: text.trim(), sport: sp, at: Date.now() }, ...posts] });
    router.replace('/feed');
  };
  return (
    <Screen footer={<CTA label={tr('Post', 'انشر')} disabled={!text.trim()} onPress={post} />}>
      <TopBar title={tr('New post', 'منشور جديد')} />
      <View style={{ marginTop: 16, gap: 8 }}>
        <Card radius={R.md} style={{ gap: 6 }}>
          <Label>{tr('What happened?', 'وش صار؟')}</Label>
          <TextInput value={text} onChangeText={setText} multiline autoFocus placeholder={tr('Golden point win with Faisal 💪', 'فزنا بالنقطة الذهبية مع فيصل 💪')} placeholderTextColor={c.sub}
            style={[type(16), { color: c.ink, minHeight: 80, textAlignVertical: 'top' }]} />
        </Card>
        <Card style={{ gap: 8 }}>
          <Label>{tr('Sport', 'الرياضة')}</Label>
          <Row wrap>{PICKABLE.slice(0, 6).map((s) => <Pill key={s.id} label={tr(...s.name)} on={sp === s.id} icon={<SportIcon id={s.id} size={16} color={sp === s.id ? '#FFFFFF' : c.ink} />} onPress={() => setSp(s.id)} />)}</Row>
        </Card>
        <Card style={{ gap: 8 }}>
          <Label>{tr('Tag your crew', 'اذكر شلّتك')}</Label>
          <Row wrap>{crew.slice(0, 5).map((id) => <Pill key={id} label={tr(...person(id).name)} on={tags.includes(id)} onPress={() => setTags(tags.includes(id) ? tags.filter((x) => x !== id) : [...tags, id])} />)}</Row>
        </Card>
        <Card style={{ gap: 8 }}>
          <Label>{tr('Who sees it', 'مين يشوفه')}</Label>
          <Seg items={[tr('Crew', 'الشلّة'), tr('Same gym', 'نفس النادي'), tr('Everyone', 'الكل')]} value={who} onChange={setWho} />
        </Card>
      </View>
    </Screen>
  );
}
