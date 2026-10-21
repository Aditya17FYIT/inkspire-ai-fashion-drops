import { useState,useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import Navbar from '@/components/Navbar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
export default function Password({reset=false}:{reset?:boolean}) {
  const [value,setValue]=useState(''),[message,setMessage]=useState(''),[busy,setBusy]=useState(false),[recovery,setRecovery]=useState(window.location.hash.includes('type=recovery'));
  useEffect(()=>{const {data:{subscription}}=supabase.auth.onAuthStateChange(event=>{if(event==='PASSWORD_RECOVERY')setRecovery(true);});return()=>subscription.unsubscribe();},[]);
  async function submit(e:React.FormEvent){e.preventDefault();setBusy(true);try {if(reset && !recovery)throw new Error('Open the password-reset link from your email.');const {error}= reset? await supabase.auth.updateUser({password:value}):await supabase.auth.resetPasswordForEmail(value,{redirectTo:window.location.origin+'/reset-password'});if(error)throw error;setMessage(reset?'Password updated. You can sign in with your new password.':'Check your email for a password-reset link.');}catch(e){setMessage(e instanceof Error?e.message:'Request failed');}finally{setBusy(false);}}
  return <><Navbar/><main className="container pt-28 max-w-md"><h1 className="text-3xl font-bold mb-6">{reset?'Set new password':'Reset password'}</h1><form onSubmit={submit} className="space-y-4"><label className="block">{reset?'New password':'Email'}<Input required type={reset?'password':'email'} minLength={reset?8:undefined} value={value} onChange={e=>setValue(e.target.value)}/></label><Button disabled={busy || (reset && !recovery)} type="submit">{reset?'Save password':'Send reset link'}</Button><p role="status">{message}</p></form></main></>;
}