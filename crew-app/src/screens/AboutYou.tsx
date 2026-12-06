import { useState } from 'react';
import { TextInput, View } from 'react-native';
import { router } from 'expo-router';
import { useApp, useL, Level } from '@/store';
import { LEVELS, PICKABLE } from '@/data';
import { useTheme } from '@/theme';
import { SportIcon } from '@/icons';
import { back, Col, CTA, H1, Label, Pill, Row, Screen, Seg, Steps, TopBar, useType } from '@/ui';

/** Sign-up step 3, reused as "Edit profile". */
export default function AboutYou({ edit = false }: { edit?: boolean }) {
  const { tr } = useL();
  const { c } = useTheme();
  const type = useType();
  const st = useApp();
  const [name, setName] = useState(st.name);
  const ok = name.trim().length > 1 && st.sports.length > 0;
  const save = () => {
    st.set({ name: name.trim() });
    if (edit) back();
    else router.push('/schedule');
  };
  return (
    <Screen footer={<CTA label={edit ? tr('Save', 'حفظ') : tr('Continue', 'التالي')} disabled={!ok} onPress={save} />}>
      <TopBar title={edit ? tr('Edit profile', 'تعديل الملف') : undefined} />
      {!edit ? <View style={{ marginTop: 14 }}><Steps n={3} /></View> : null}
      <View style={{ marginTop: 22 }}><H1>{edit ? tr('Your name & sports', 'اسمك ورياضاتك') : tr('About you', 'عرّفنا عليك')}</H1></View>
      <Col gap={6} style={{ marginTop: 16 }}>
        <Label>{tr('First name', 'الاسم الأول')}</Label>
        <TextInput value={name} onChangeText={setName} placeholder={tr('Your first name', 'اسمك الأول')} placeholderTextColor={c.sub} maxLength={24}
          style={[type(17, 600), { color: c.ink, backgroundColor: c.card, borderRadius: 18, paddingHorizontal: 16, paddingVertical: 14 }]} />
      </Col>
      <Col gap={10} style={{ marginTop: 18 }}>
        <Label>{tr('Your sports · pick any', 'رياضاتك · اختر اللي تبي')}</Label>
        <Row wrap>
          {PICKABLE.map((s) => {
            const on = st.sports.includes(s.id);
            return <Pill key={s.id} on={on} label={tr(...s.name)} icon={<SportIcon id={s.id} size={18} color={on ? '#FFFFFF' : c.ink} />} onPress={() => st.toggle('sports', s.id)} />;
          })}
        </Row>
      </Col>
      <Col gap={10} style={{ marginTop: 18 }}>
        <Label>{tr('Your level', 'مستواك')}</Label>
        <Seg items={LEVELS.map((l) => tr(...l))} value={st.level} onChange={(i) => st.set({ level: i as Level })} />
      </Col>
    </Screen>
  );
}
