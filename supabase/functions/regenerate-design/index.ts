import { createClient, corsHeaders } from 'npm:@supabase/supabase-js@2';
import { generateImage, GatewayError } from 'npm:@lovable.dev/ai-gateway@0.3.0';
import type {} from '../_shared/ai-gateway/models.d.ts';
import { z } from 'npm:zod@3.25.76';

const BodySchema = z.object({ designId: z.string().min(1).max(80), prompt: z.string().trim().min(1).max(2000) }).strict();
const response = (body: Record<string, unknown>, status: number) => new Response(JSON.stringify(body), { status, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });
  if (req.method !== 'POST') return response({ error: 'Method not allowed.' }, 405);

  const authorization = req.headers.get('Authorization');
  if (!authorization?.startsWith('Bearer ')) return response({ error: 'Sign in with an administrator account first.' }, 401);
  const url = Deno.env.get('SUPABASE_URL');
  const anonKey = Deno.env.get('SUPABASE_ANON_KEY');
  if (!url || !anonKey) return response({ error: 'The artwork service is not configured.' }, 500);
  const supabase = createClient(url, anonKey, { global: { headers: { Authorization: authorization } }, auth: { autoRefreshToken: false, persistSession: false } });
  const { data: userResult, error: authError } = await supabase.auth.getUser(authorization.slice('Bearer '.length));
  if (authError || !userResult.user) return response({ error: 'Your sign-in has expired. Sign in again.' }, 401);
  const { data: isAdmin, error: roleError } = await supabase.rpc('has_role', { _user_id: userResult.user.id, _role: 'admin' });
  if (roleError || isAdmin !== true) return response({ error: 'Admin access is required to regenerate catalogue artwork.' }, 403);

  let input: z.infer<typeof BodySchema>;
  try {
    const parsed = BodySchema.safeParse(await req.json());
    if (!parsed.success) return response({ error: 'Enter a design and a prompt no longer than 2,000 characters.' }, 400);
    input = parsed.data;
  } catch {
    return response({ error: 'The design request could not be read.' }, 400);
  }

  const { data: design, error: designError } = await supabase.from('designs').select('id,title,colour,prompt').eq('id', input.designId).maybeSingle();
  if (designError || !design) return response({ error: 'Design not found.' }, 404);
  const prompt = `Create a high quality, photorealistic front-view flat-lay product photograph of one ${design.colour || 'black'} heavyweight crew-neck T-shirt, centered on a clean neutral studio surface. Print the following design on the chest and make the artwork the clear focus: ${input.prompt}. The garment print must visibly follow that art direction and palette. Crisp fabric texture, accurate screen-print edges, no model, no props, no watermarks, no extra lettering or logos unless explicitly described in the design. Portrait product image.`;

  try {
    const result = await generateImage({ model: 'openai/gpt-image-2.5-sunburst', prompt, size: '1024x1536', quality: 'high', output_format: 'png', n: 1, background: 'opaque' });
    const encoded = result.data?.[0]?.b64_json;
    if (!encoded) return response({ error: 'The image service returned no artwork. The saved prompt is still available; try again later.' }, 502);
    const bytes = Uint8Array.from(atob(encoded), (character) => character.charCodeAt(0));
    const path = `${userResult.user.id}/${design.id}/${crypto.randomUUID()}.png`;
    const { error: uploadError } = await supabase.storage.from('design-artwork').upload(path, bytes, { contentType: 'image/png', upsert: false });
    if (uploadError) return response({ error: 'Artwork was generated but could not be saved. Check storage access and try again.' }, 500);
    const { error: updateError } = await supabase.from('designs').update({ prompt: input.prompt, image_path: path }).eq('id', design.id);
    if (updateError) return response({ error: 'Artwork was saved privately but could not be attached to this design.' }, 500);
    return response({ success: true }, 200);
  } catch (error) {
    if (error instanceof GatewayError) console.error('Design image generation failed', { code: error.code, httpStatus: error.httpStatus, outcome: error.outcome, ids: error.ids });
    else console.error('Design image generation failed');
    return response({ error: 'Artwork generation could not complete. Your saved prompt is unchanged; try again later.' }, 502);
  }
});