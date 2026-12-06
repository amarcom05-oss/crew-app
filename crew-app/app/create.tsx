import { TextInput, View } from 'react-native';
import { router } from 'expo-router';
import { useApp, useL, Level } from '@/store';
import { DAYS, LEVELS, PICKABLE, TIMES, VENUES } from '@/data';
import { GREEN, useTheme } from '@/theme';
import { Icon, SportIcon } from '@/icons';
import { Card, Col, CTA, GDot, Label, Num, Pill, Row, Screen, Seg, Stepper, T, Tile, TopBar, useType } from '@/ui';

export default function Create() {
  const { tr } = useL();
  const { c } = useTheme();
  const type = useType();
  const { draft, setDraft, hosted, set, gender } = useApp();
  const v = VENUES[draft.venue];
  const post = () => {
    const id = `h${Date.now()}`;
    set({ hosted: [...hosted, { id, ...draft }], draft: { ...draft, note: '' } });
    router.replace({ pathname: '/session', params: { id } });
  };
  return (
    <Screen footer={<CTA label={tr('Post session', 'انشر الجلسة')} onPress={post} />}>
      <TopBar title={tr('New session', 'جلسة جديدة')} />
      <Row wrap style={{ marginTop: 16 }}>
        {PICKABLE.map((s) => {
          const on = draft.sport === s.id;
          return <Pill key={s.id} label={tr(...s.name)} on={on} icon={<SportIcon id={s.id} size={18} color={on ? '#FFFFFF' : c.ink} />} onPress={() => setDraft({ sport: s.id })} />;
        })}
      </Row>
      <View style={{ marginTop: 14, gap: 8 }}>
        <Row>
          <Tile label={tr('Day', 'اليوم')} onPress={() => router.push('/time')}><Num v={tr(...DAYS[draft.day])} size={20} /></Tile>
          <Tile label={tr('Time', 'الوقت')} onPress={() => router.push('/time')}><Num v={tr(...TIMES[draft.time])} size={20} /></Tile>
        </Row>
        <Card onPress={() => router.push('/venue')} style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          <Icon name="pin" color={c.ink} />
          <Col gap={0} style={{ flex: 1 }}><T size={16} w={600}>{tr(...v.name)}</T><Label>{tr(...v.sub)}</Label></Col>
          <Icon name="next" color={c.sub} />
        </Card>
        <Card style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <Col gap={0}><T size={16} w={600}>{tr('Players', 'اللاعبين')}</T><Label>{tr('Including you', 'وأنت منهم')}</Label></Col>
          <Stepper value={draft.players} onChange={(n) => setDraft({ players: n })} min={2} max={22} />
        </Card>
        <Card style={{ gap: 8 }}>
          <Label>{tr('Level', 'المستوى')}</Label>
          <Seg items={LEVELS.map((l) => tr(...l))} value={draft.level} onChange={(i) => setDraft({ level: i as Level })} />
        </Card>
        <Card style={{ gap: 6 }}>
          <Label>{tr('Note for everyone', 'ملاحظة للجميع')}</Label>
          <TextInput value={draft.note} onChangeText={(t) => setDraft({ note: t })} multiline placeholder={tr('If it rains we move indoors. Pay at the desk.', 'إذا مطرت نروح للملعب الداخلي. والدفع عند الاستقبال.')} placeholderTextColor={c.sub}
            style={[type(15), { color: c.ink, minHeight: 44, textAlignVertical: 'top' }]} />
        </Card>
        <Pill label={gender === 'female' ? tr('Visible to women only · same gender', 'يطلع للنساء بس · نفس الجنس') : tr('Visible to men only · same gender', 'يطلع للرجال بس · نفس الجنس')} icon={<GDot c={GREEN} s={8} />} />
      </View>
    </Screen>
  );
}
