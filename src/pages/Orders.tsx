import { useQuery } from '@tanstack/react-query';
import { useParams } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import { useAuth } from '@/components/AuthProvider';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
export default function Orders() {
  const { id } = useParams(); const { user } = useAuth();
  const { data = [], isLoading, error } = useQuery({ queryKey:['orders',user?.id], enabled:!!user, queryFn:async()=>{const {data,error}=await supabase.from('orders').select('*').order('created_at',{ascending:false});if(error)throw error;return data||[];} });
  const rows=id?data.filter(o=>o.id===id):data;
  const title=(snapshot:unknown)=>typeof snapshot==='object'&&snapshot!==null&&!Array.isArray(snapshot)&&'title' in snapshot&&typeof snapshot.title==='string'?snapshot.title:'InkSpire design';
  return <><Navbar/><main className="container pt-24 pb-20"><h1 className="text-3xl font-bold mb-2">{id?'Reservation saved':'My orders'}</h1><p className="text-muted-foreground mb-8">Track reservations and order updates.</p>{isLoading&&<p role="status">Loading orders…</p>}{error&&<p role="alert" className="text-destructive">{error.message}</p>}{!isLoading&&rows.length===0&&<div className="py-10 border-y border-border"><p>No reservations found.</p><Button asChild className="mt-4"><Link to="/gallery">Browse designs</Link></Button></div>}<div className="space-y-5">{rows.map(o=><article key={o.id} className="border-y border-border py-5"><div className="flex flex-wrap justify-between gap-3"><div><h2 className="font-semibold text-lg">{title(o.design_snapshot)} · Size {o.size}</h2><p className="text-sm text-muted-foreground">₹{(o.amount_paise/100).toFixed(0)} reservation · {new Date(o.created_at).toLocaleDateString()}</p></div><span className="font-bold text-primary">{o.status}</span></div><p className="text-sm mt-3">Payment: {o.payment_status==='pending'?'Not collected':o.payment_status.replaceAll('_',' ')}</p>{o.status==='Shipped'&&o.tracking_id&&<p className="text-sm mt-1">Courier reference: {o.tracking_id}</p>}{o.status==='Cancelled'&&<p className="text-sm text-muted-foreground mt-2">This reservation was cancelled. A refund may need review by InkSpire; no automatic transfer has been verified.</p>}</article>)}</div></main></>;
}