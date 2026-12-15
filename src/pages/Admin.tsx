import { useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { ArrowDownUp, Check, Clock3, PackageCheck, ShieldAlert } from 'lucide-react';
import { toast } from 'sonner';
import Navbar from '@/components/Navbar';
import { useDesigns } from '@/hooks/use-pilot';
import { supabase } from '@/integrations/supabase/client';
import DesignPromptEditor from '@/components/DesignPromptEditor';
import { Button } from '@/components/ui/button';

export default function Admin() {
  const { data = [], isLoading, error } = useDesigns();
  const [filter, setFilter] = useState('all');
  const [sort, setSort] = useState<'demand' | 'newest'>('demand');
  const [thresholds, setThresholds] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState('');
  const [tab, setTab] = useState<'designs' | 'orders' | 'reports'>('designs');
  const { data: orders = [], refetch: refetchOrders } = useQuery({ queryKey: ['admin-orders'], queryFn: async () => { const { data, error } = await supabase.from('orders').select('*').order('created_at', { ascending: false }); if (error) throw error; return data || []; } });
  const { data: reports = [], refetch: refetchReports } = useQuery({ queryKey: ['admin-reports'], queryFn: async () => { const { data, error } = await supabase.from('design_reports').select('id,design_id,reason,created_at,designs(title)').order('created_at', { ascending: false }); if (error) throw error; return (data || []).map(r => ({ ...r, design: Array.isArray(r.designs) ? r.designs[0] : r.designs })); } });
  const shown = useMemo(() => data.filter(d => filter === 'all' || d.status === filter).sort((a,b) => sort === 'newest' ? b.createdAt.localeCompare(a.createdAt) : b.preorderCount-a.preorderCount || b.votes-a.votes || b.likes-a.likes), [data, filter, sort]);
  async function setStatus(id: string, status: string) {
    if (status === 'in_production') { toast.error('Production can only start after the paid-order threshold is verified.'); return; }
    const { error } = await supabase.from('designs').update({ status }).eq('id', id);
    if (error) toast.error(error.message); else { toast.success('Design status updated.'); window.location.reload(); }
  }
  async function updateThreshold(id: string, current: number) {
    const value = Number(thresholds[id] ?? current);
    if (!Number.isInteger(value) || value < 1 || value > 10000) { toast.error('Threshold must be between 1 and 10,000.'); return; }
    setSaving(id); const { error } = await supabase.from('designs').update({ threshold: value }).eq('id', id); setSaving('');
    if (error) toast.error(error.message); else toast.success(`Production threshold set to ${value} paid orders.`);
  }
  async function closeDrop(id: string) {
    setSaving(id); const { error } = await supabase.rpc('admin_close_drop', { p_design_id: id }); setSaving('');
    if (error) toast.error(error.message); else { toast.success('Drop closed.'); window.location.reload(); }
  }
  async function transitionOrder(orderId: string, status: string) {
    const tracking = status === 'Shipped' ? window.prompt('Enter the courier tracking ID') : null;
    if (status === 'Shipped' && !tracking?.trim()) return;
    const { error } = await supabase.rpc('admin_order_transition', { p_order_id: orderId, p_status: status, p_tracking: tracking });
    if (error) toast.error(error.message); else { toast.success('Order updated.'); void refetchOrders(); }
  }
  async function reviewReport(id: string, designId: string, action: 'rejected' | 'live') {
    const { error } = await supabase.from('designs').update({ status: action, moderation_note: action === 'rejected' ? 'Rejected during moderation review.' : '' }).eq('id', designId);
    if (error) toast.error(error.message); else { toast.success('Moderation review saved.'); void refetchReports(); }
  }
  return <div className="min-h-screen bg-background"><Navbar/><main className="container pt-24 pb-20"><h1 className="text-3xl font-bold mb-2">Admin Dashboard</h1><p className="text-muted-foreground mb-8">Designs, paid demand, order status and community reports.</p>
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">{[{label:'Visible designs',value:data.filter(d=>d.status==='live').length,icon:Check},{label:'Paid pre-orders',value:data.reduce((n,d)=>n+d.preorderCount,0),icon:PackageCheck},{label:'Pending orders',value:orders.filter(o=>o.status==='Placed').length,icon:Clock3},{label:'Open reports',value:reports.length,icon:ShieldAlert}].map(s=><div key={s.label} className="border-y border-border py-4"><s.icon className="h-5 w-5 text-primary"/><p className="text-2xl font-bold mt-2">{s.value}</p><p className="text-sm text-muted-foreground">{s.label}</p></div>)}</div>
    <div className="flex gap-2 border-b border-border mb-6">{(['designs','orders','reports'] as const).map(item=><Button key={item} variant={tab===item?'default':'ghost'} onClick={()=>setTab(item)}>{item==='designs'?'Designs':item==='orders'?'Orders':'Reports'}</Button>)}</div>
    {tab==='designs'&&<><div className="flex flex-wrap gap-3 mb-6"><label className="sr-only" htmlFor="admin-filter">Filter designs</label><select id="admin-filter" aria-label="Filter designs by status" className="h-10 rounded-md border border-input bg-background px-3" value={filter} onChange={e=>setFilter(e.target.value)}><option value="all">All statuses</option>{['pending_review','rejected','live','in_production','sold_out','threshold_missed'].map(s=><option key={s} value={s}>{s.replaceAll('_',' ')}</option>)}</select><Button variant="outline" onClick={()=>setSort(sort==='demand'?'newest':'demand')}><ArrowDownUp/>Sort: {sort==='demand'?'paid demand':'newest'}</Button></div>{isLoading&&<p role="status">Loading designs…</p>}{error&&<p role="alert" className="text-destructive">{error.message}</p>}<div className="space-y-5">{shown.map(d=><article key={d.id} className="border-y border-border py-5"><div className="grid md:grid-cols-[5rem_1fr_auto] items-start gap-4"><img src={d.image} alt={d.title} className="w-20 h-24 object-cover rounded"/><div><h2 className="font-semibold text-lg">{d.title}</h2><p className="text-sm text-muted-foreground">{d.category} · {d.track} · {d.status.replaceAll('_',' ')} · {d.preorderCount} paid orders · {d.votes} votes</p><p className="text-sm text-muted-foreground mt-1">{d.prompt}</p></div><select aria-label={`Set ${d.title} status`} disabled={d.status==='in_production'} className="h-10 rounded-md border border-input bg-background px-3" value={d.status} onChange={e=>void setStatus(d.id,e.target.value)}>{['pending_review','rejected','live','sold_out','threshold_missed','in_production'].map(s=><option key={s}>{s}</option>)}</select></div><div className="mt-4 flex flex-wrap items-end gap-3"><label className="text-sm">Paid-order threshold<input aria-label={`${d.title} production threshold`} type="number" min="1" max="10000" value={thresholds[d.id]??d.threshold} onChange={e=>setThresholds({...thresholds,[d.id]:e.target.value})} className="block w-36 h-10 rounded-md border border-input bg-background px-3 mt-1"/></label><Button variant="outline" size="sm" disabled={saving===d.id} onClick={()=>void updateThreshold(d.id,d.threshold)}>Save threshold</Button>{d.status==='live'&&d.track==='mass'&&<Button variant="secondary" size="sm" disabled={saving===d.id} onClick={()=>void closeDrop(d.id)}>Close drop & check threshold</Button>}<DesignPromptEditor designId={d.id} initialPrompt={d.prompt} compact/></div></article>)}</div></>}
    {tab==='orders'&&<div className="space-y-4">{orders.length===0&&<p className="text-muted-foreground py-8">No saved reservations yet.</p>}{orders.map(o=><article key={o.id} className="border-y border-border py-4"><div className="flex flex-wrap justify-between gap-3"><div><h2 className="font-semibold">{o.design_snapshot?.title || 'Design reservation'} · {o.size}</h2><p className="text-sm text-muted-foreground">{o.customer_name} · {o.phone} · ₹{(o.amount_paise/100).toFixed(0)} · {o.payment_status}</p><p className="text-sm">{o.status}{o.tracking_id?` · Tracking ${o.tracking_id}`:''}</p></div><OrderActions status={o.status} onChoose={s=>void transitionOrder(o.id,s)}/></div></article>)}</div>}
    {tab==='reports'&&<div className="space-y-4">{reports.length===0&&<p className="text-muted-foreground py-8">No community reports.</p>}{reports.map(r=><article key={r.id} className="border-y border-border py-4"><h2 className="font-semibold">{r.design?.title||'Design report'}</h2><p className="text-sm text-muted-foreground">{r.reason}</p><div className="flex gap-2 mt-3"><Button size="sm" onClick={()=>void reviewReport(r.id,r.design_id,'live')}>Keep design</Button><Button size="sm" variant="destructive" onClick={()=>void reviewReport(r.id,r.design_id,'rejected')}>Reject design</Button></div></article>)}</div>}
  </main></div>;
}
function OrderActions({status,onChoose}:{status:string;onChoose:(next:string)=>void}) {
  const options=status==='Placed'?['Confirmed','Cancelled']:status==='Confirmed'?['In production','Cancelled']:status==='In production'?['Shipped','Cancelled']:status==='Shipped'?['Delivered']:[];
  return options.length?<select aria-label="Update order status" className="h-10 rounded-md border border-input bg-background px-3" defaultValue="" onChange={e=>{if(e.target.value)onChoose(e.target.value);e.target.value='';}}><option value="">Update status</option>{options.map(s=><option key={s}>{s}</option>)}</select>:null;
}