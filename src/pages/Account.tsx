import { useEffect, useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/components/AuthProvider';
import Navbar from '@/components/Navbar';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

export default function Account() {
  const { user } = useAuth();
  const [name, setName] = useState('');
  const [avatar, setAvatar] = useState('');
  const [avatarUrl, setAvatarUrl] = useState('');
  const [saving, setSaving] = useState(false);
  useEffect(() => { if (!user) return; void supabase.from('profiles').select('display_name,avatar_url').eq('id',user.id).maybeSingle().then(async ({data}) => { if (!data) return; setName(data.display_name); setAvatar(data.avatar_url||''); if (data.avatar_url) { const {data:signed}=await supabase.storage.from('design-artwork').createSignedUrl(data.avatar_url,3600); setAvatarUrl(signed?.signedUrl||''); } }); },[user]);
  async function upload(file?: File) { if (!user || !file) return; if (!file.type.startsWith('image/') || file.size > 5_000_000) { toast.error('Choose an image smaller than 5 MB.'); return; } setSaving(true); const path=`${user.id}/avatar-${crypto.randomUUID()}.${file.name.split('.').pop()||'png'}`; const {error}=await supabase.storage.from('design-artwork').upload(path,file,{contentType:file.type,upsert:false}); if(error){toast.error(error.message);setSaving(false);return;} setAvatar(path); const {data:signed}=await supabase.storage.from('design-artwork').createSignedUrl(path,3600); setAvatarUrl(signed?.signedUrl||''); setSaving(false); }
  async function save(e:React.FormEvent) { e.preventDefault(); if(!user)return; setSaving(true); const {error}=await supabase.from('profiles').update({display_name:name.trim(),avatar_url:avatar||null}).eq('id',user.id);setSaving(false);if(error)toast.error(error.message);else toast.success('Profile saved.'); }
  return <><Navbar/><main className="container pt-24 pb-16 max-w-xl"><h1 className="text-3xl font-bold mb-2">Your account</h1><p className="text-muted-foreground mb-8">{user?.email}</p><form className="space-y-5" onSubmit={save}><label className="block">Display name<Input required maxLength={80} value={name} onChange={e=>setName(e.target.value)}/></label><div className="flex items-center gap-4">{avatarUrl&&<img src={avatarUrl} alt="Your profile avatar" className="h-16 w-16 rounded-full object-cover"/>}<label className="block">Optional avatar<input className="block mt-2 text-sm" type="file" accept="image/*" onChange={e=>void upload(e.target.files?.[0])}/></label></div><Button disabled={saving}>{saving?'Saving…':'Save profile'}</Button></form><div className="mt-8 border-t border-border pt-5"><Button variant="outline" onClick={()=>void supabase.auth.signOut()}>Sign out</Button></div></main></>;
}