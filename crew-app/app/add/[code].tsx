import { Redirect, useLocalSearchParams } from 'expo-router';
import { useApp } from '@/store';

/** Where a friend code leads when the iPhone's own Camera reads it: crew://add/CRO-123456 */
export default function Add() {
  const { code } = useLocalSearchParams<{ code?: string }>();
  const onboarded = useApp((s) => s.onboarded);
  return <Redirect href={(onboarded ? { pathname: '/qr', params: { scan: '1', add: code } } : '/welcome') as any} />;
}
