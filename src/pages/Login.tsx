import { useState, useEffect } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { lovable } from '@/integrations/lovable';
import '@lovable.dev/cloud-auth-js/styles.css';
import { useAuth } from '@/components/AuthProvider';
import Navbar from '@/components/Navbar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { safeDestination } from '@/lib/pilot-rules';
export default function Login() {
  const [signup,setSignup]=useState(false),[email,setEmail]=useState(''),[password,setPassword]=useState(''),[name,setName]=useState(''),[busy,setBusy]=useState(false),[message,setMessage]=useState('');
  const {user,loading}=useAuth(); const navigate=useNavigate(); const [params]=useSearchParams();
  const next=safeDestination(params.get('next') || sessionStorage.getItem('inkspire-next'));
  useEffect(()=>{if(user && !loading) {sessionStorage.removeItem('inkspire-next');navigate(next,{replace:true});}},[user,loading,next,navigate]);
  async function submit(e:React.FormEvent) {
    e.preventDefault();setBusy(true);setMessage('');sessionStorage.setItem('inkspire-next',next);
    try {
      if(signup) { const {data,error}=await supabase.auth.signUp({email,password,options:{data:{display_name:name},emailRedirectTo:window.location.origin+'/auth/callback'}}); if(error) throw error; if(!data.session) setMessage('Check your email to confirm your account before signing in.'); }
      else {const {error}=await supabase.auth.signInWithPassword({email,password});if(error) throw error;}
    } catch(e) {setMessage(e instanceof Error?e.message:'Sign-in failed');} finally{setBusy(false);}
  }
  async function social(provider:'google'|'lovable') {setBusy(true);setMessage('');sessionStorage.setItem('inkspire-next',next);try {const result=await lovable.auth.signInWithOAuth(provider,{redirect_uri:window.location.origin+'/auth/callback'});if(result.error) throw result.error;}catch(e){setMessage(e instanceof Error?e.message:'Sign-in failed');}finally{setBusy(false);}}
  return <div className="min-h-screen bg-background"><Navbar/><main className="container pt-28 pb-16 max-w-md"><h1 className="text-4xl font-bold mb-8">{signup?'Join InkSpire':'Welcome back'}</h1><div className="grid gap-3 mb-6"><Button variant="outline" disabled={busy} onClick={()=>social('google')}>Continue with Google</Button><Button className="lovable-auth-button" disabled={busy} onClick={()=>social('lovable')}>Continue with Lovable</Button></div><form onSubmit={submit} className="space-y-4">{signup && <label className="block">Display name<Input required maxLength={80} value={name} onChange={e=>setName(e.target.value)}/></label>}<label className="block">Email<Input type="email" autoComplete="email" required value={email} onChange={e=>setEmail(e.target.value)}/></label><label className="block">Password<Input type="password" autoComplete={signup?'new-password':'current-password'} minLength={8} required value={password} onChange={e=>setPassword(e.target.value)}/></label><Button className="w-full" disabled={busy} type="submit">{busy?'Please wait…':signup?'Create account':'Sign in'}</Button></form><p role="status" className="text-sm mt-4 text-primary break-words">{message}</p><Button variant="link" className="px-0" onClick={()=>{setSignup(!signup);setMessage('');}}>{signup?'Already have an account? Sign in':'New here? Create account'}</Button><Link to="/forgot-password" className="block text-sm text-muted-foreground">Forgot password?</Link></main></div>;
}