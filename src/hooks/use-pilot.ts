import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { designs as samples, Design } from '@/data/designs';
import { useAuth } from '@/components/AuthProvider';
export interface PilotDesign extends Omit<Design,'status'> {
  status: string; votes: number; saves: number; threshold:number; endsAt:string; track:string; colour:string; price:number; sizes:string[]; credit:string; imagePath:string | null;
}
export function useDesigns() {
  const {user,isAdmin} = useAuth();
  return useQuery({queryKey:['catalogue',user?.id,isAdmin],queryFn:async () => {
    const [{data,error},{data:stats,error:statsError}] = await Promise.all([supabase.from('designs').select('*').order('created_at',{ascending:false}),supabase.rpc('design_demand')]);
    if(error || statsError) throw error || statsError;
    return await Promise.all((data || []).map(async d => {
      const sample = samples.find(s => s.id === d.id);
      const counts = stats?.find(s => s.design_id === d.id);
      let image = sample?.image || '';
      if(d.image_path) {
        const {data:signed} = await supabase.storage.from('design-artwork').createSignedUrl(d.image_path,3600);
        image = signed?.signedUrl || '';
      }
      return {id:d.id,title:d.title,prompt:d.prompt,image,category:d.category as Design['category'],tags:d.tags,likes:Number(counts?.likes||0),comments:0,preorderCount:Number(counts?.preorders||0),status:d.status,createdAt:d.created_at,votes:Number(counts?.votes||0),saves:Number(counts?.saves||0),threshold:d.threshold,endsAt:d.voting_ends_at,track:d.track,colour:d.colour,price:d.price_paise/100,sizes:d.sizes,credit:d.designer_credit,imagePath:d.image_path} satisfies PilotDesign;
    }));
  }});
}
export function useEngagement() {
  const {user} = useAuth();
  const cache = useQueryClient();
  const events = useQuery({queryKey:['events',user?.id],enabled:!!user,queryFn:async()=> {
    const {data,error} = await supabase.from('vote_events').select('design_id,kind').eq('user_id',user?.id || '');
    if(error) throw error; return data || [];
  }});
  const mutation = useMutation({mutationFn:async ({id,kind}:{id:string;kind:'vote'|'like'|'save'})=> {
    if(!user) throw new Error('Sign in first');
    const {error} = await supabase.from('vote_events').insert({user_id:user.id,design_id:id,kind});
    if(error) throw new Error(error.code === '23505' ? 'You already added this vote, like or save.' : error.message);
  },onSuccess:()=> {void cache.invalidateQueries({queryKey:['catalogue']}); void cache.invalidateQueries({queryKey:['events']});}});
  return {events:events.data || [],mutation};
}