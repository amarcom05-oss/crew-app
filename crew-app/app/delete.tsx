import { View } from 'react-native';
import { router } from 'expo-router';
import { useApp, useL } from '@/store';
import { RED } from '@/theme';
import { Icon } from '@/icons';
import { back, CTA, Press, Sheet, T } from '@/ui';

export default function Delete() {
  const { tr } = useL();
  const reset = useApp((s) => s.reset);
  const confirm = () => {
    // TODO(backend): DELETE /me before clearing local data
    reset();
    if (router.canDismiss?.()) router.dismissAll();
    router.replace('/welcome');
  };
  return (
    <Sheet>
      <View style={{ width: 56, height: 56, borderRadius: 18, backgroundColor: RED, alignItems: 'center', justifyContent: 'center' }}><Icon name="trash" color="#FFFFFF" /></View>
      <T size={22} w={600}>{tr('Delete your account?', 'تبي تحذف حسابك؟')}</T>
      <T size={15} sub>{tr('Your profile, chats, sessions and streak will be gone for good. Open splits you organised get cancelled.', 'ملفك ومحادثاتك وجلساتك ومتتاليتك بتنحذف نهائيًا، والتقسيمات اللي فاتحها بتنلغي.')}</T>
      <CTA danger label={tr('Delete for good', 'احذف نهائيًا')} onPress={confirm} />
      <Press onPress={back} style={{ padding: 8 }}><T size={16} w={600} align="center">{tr('Keep my account', 'خلّ حسابي')}</T></Press>
    </Sheet>
  );
}
