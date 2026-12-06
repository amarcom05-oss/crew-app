import { useEffect, useRef, useState } from 'react';
import { Animated, Easing, Image, Pressable, TextInput, View } from 'react-native';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useL } from '@/store';
import { sport } from '@/data';
import { LIME } from '@/theme';
import { Icon } from '@/icons';
import { Avatar, back, Col, Press, Row, T, useType } from '@/ui';

const SLIDES = [
  { img: 'padel' as const, tag: ['Court 3 · 7:30 pm', 'ملعب ٣ · ٧:٣٠ م'] as [string, string], text: ['Need one more for tonight 🎾', 'نبي واحد زيادة الليلة 🎾'] as [string, string] },
  { img: 'gym' as const, tag: ['Leg day', 'يوم الرجل'] as [string, string], text: ['New PR: 140 kg squat', 'رقم جديد: سكوات ١٤٠ كجم'] as [string, string] },
  { img: 'running' as const, tag: ['5:30 am', '٥:٣٠ ص'] as [string, string], text: ['Who’s in for Wadi Hanifa?', 'مين معنا وادي حنيفة؟'] as [string, string] },
];

export default function Story() {
  const { tr } = useL();
  const type = useType();
  const ins = useSafeAreaInsets();
  const [i, setI] = useState(0);
  const p = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    p.setValue(0);
    const a = Animated.timing(p, { toValue: 1, duration: 5000, easing: Easing.linear, useNativeDriver: false });
    a.start(({ finished }) => { if (finished) (i < SLIDES.length - 1 ? setI(i + 1) : back()); });
    return () => a.stop();
  }, [i]);
  const s = SLIDES[i];
  return (
    <View style={{ flex: 1, backgroundColor: '#000' }}>
      <Image source={sport(s.img).img} style={{ position: 'absolute', width: '100%', height: '100%' }} resizeMode="cover" />
      <LinearGradient colors={['rgba(0,0,0,0.55)', 'rgba(0,0,0,0)', 'rgba(0,0,0,0)', 'rgba(0,0,0,0.75)']} locations={[0, 0.3, 0.6, 1]} style={{ position: 'absolute', top: 0, bottom: 0, left: 0, right: 0 }} />
      {/* tap the sides to move between stories */}
      <Row gap={0} style={{ position: 'absolute', top: 0, bottom: 0, left: 0, right: 0 }}>
        <Pressable style={{ flex: 1, height: '100%' }} onPress={() => setI(Math.max(0, i - 1))} />
        <Pressable style={{ flex: 2, height: '100%' }} onPress={() => (i < SLIDES.length - 1 ? setI(i + 1) : back())} />
      </Row>
      <View style={{ paddingTop: ins.top + 8, paddingHorizontal: 16 }}>
        <Row gap={4}>
          {SLIDES.map((_, k) => (
            <View key={k} style={{ flex: 1, height: 3, borderRadius: 2, backgroundColor: 'rgba(255,255,255,0.4)', overflow: 'hidden' }}>
              <Animated.View style={{ height: 3, backgroundColor: '#FFFFFF', width: k < i ? '100%' : k > i ? '0%' : p.interpolate({ inputRange: [0, 1], outputRange: ['0%', '100%'] }) }} />
            </View>
          ))}
        </Row>
        <Row gap={10} style={{ marginTop: 12 }}>
          <Avatar size={40} />
          <Col gap={0} style={{ flex: 1 }}><T size={15} w={600} color="#FFFFFF">{tr('Padel crew', 'شلّة البادل')}</T><T size={12} color="rgba(255,255,255,0.8)">{tr('Nawaf · 1h', 'نواف · قبل ساعة')}</T></Col>
          <Press label={tr('Close', 'إغلاق')} onPress={back} style={{ width: 44, height: 44, alignItems: 'center', justifyContent: 'center' }}><Icon name="x" color="#FFFFFF" /></Press>
        </Row>
      </View>
      <View pointerEvents="none" style={{ position: 'absolute', left: 20, right: 20, bottom: ins.bottom + 110, gap: 8 }}>
        <View style={{ alignSelf: 'flex-start', paddingVertical: 6, paddingHorizontal: 12, borderRadius: 999, backgroundColor: LIME }}><T size={13} w={600} color="#141414">{tr(...s.tag)}</T></View>
        <T size={30} w={600} color="#FFFFFF">{tr(...s.text)}</T>
      </View>
      <Row style={{ position: 'absolute', left: 16, right: 16, bottom: ins.bottom + 20 }}>
        <TextInput placeholder={tr('Reply…', 'رد…')} placeholderTextColor="rgba(255,255,255,0.85)" style={[type(15), { flex: 1, color: '#FFFFFF', borderWidth: 1, borderColor: 'rgba(255,255,255,0.5)', borderRadius: 999, paddingHorizontal: 18, paddingVertical: 13 }]} />
        <Press label={tr('Join', 'انضم')} onPress={() => router.replace({ pathname: '/session', params: { id: 's1' } })} style={{ paddingVertical: 14, paddingHorizontal: 20, borderRadius: 999, backgroundColor: '#FFFFFF' }}>
          <T size={15} w={600} color="#141414" align="center">{tr('Join', 'انضم')}</T>
        </Press>
      </Row>
    </View>
  );
}
