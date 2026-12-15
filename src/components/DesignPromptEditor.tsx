import { useEffect, useState } from 'react';
import { Sparkles, Save } from 'lucide-react';
import { toast } from 'sonner';
import { useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';

export default function DesignPromptEditor({ designId, initialPrompt, compact = false }: { designId: string; initialPrompt: string; compact?: boolean }) {
  const [prompt, setPrompt] = useState(initialPrompt);
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [generating, setGenerating] = useState(false);
  const cache = useQueryClient();
  useEffect(() => setPrompt(initialPrompt), [initialPrompt]);

  async function savePrompt() {
    const clean = prompt.trim();
    if (!clean || clean.length > 2000) {
      toast.error('Enter a prompt between 1 and 2,000 characters.');
      return false;
    }
    setSaving(true);
    const { error } = await supabase.from('designs').update({ prompt: clean }).eq('id', designId);
    setSaving(false);
    if (error) {
      toast.error(error.message);
      return false;
    }
    setPrompt(clean);
    void cache.invalidateQueries({ queryKey: ['catalogue'] });
    toast.success('Design prompt saved.');
    return true;
  }

  async function regenerate() {
    setGenerating(true);
    try {
      const clean = prompt.trim();
      if (!clean || clean.length > 2000) throw new Error('Enter a prompt between 1 and 2,000 characters.');
      if (clean !== initialPrompt && !(await savePrompt())) return;
      const { error } = await supabase.functions.invoke('regenerate-design', { body: { designId, prompt: clean } });
      if (error) throw error;
      void cache.invalidateQueries({ queryKey: ['catalogue'] });
      toast.success('New artwork generated from the saved prompt.');
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Artwork could not be generated. Your saved prompt is unchanged.');
    } finally {
      setGenerating(false);
    }
  }

  if (!editing) return <Button variant="outline" size="sm" onClick={() => setEditing(true)}>Edit AI prompt</Button>;
  return <section className="space-y-3" aria-label="Edit AI design prompt">
    <label className="block text-sm font-medium" htmlFor={`prompt-${designId}`}>AI design prompt</label>
    <Textarea id={`prompt-${designId}`} value={prompt} maxLength={2000} rows={compact ? 4 : 6} onChange={(event) => setPrompt(event.target.value)} />
    <p className="text-xs text-muted-foreground">{prompt.length}/2,000 characters. The saved prompt is used to make new artwork.</p>
    <div className="flex flex-wrap gap-2">
      <Button size="sm" disabled={saving || generating || prompt.trim() === initialPrompt} onClick={() => void savePrompt()}><Save />{saving ? 'Saving…' : 'Save prompt'}</Button>
      <Button size="sm" variant="secondary" disabled={saving || generating || !prompt.trim()} onClick={() => void regenerate()}><Sparkles />{generating ? 'Generating…' : 'Save & regenerate artwork'}</Button>
      <Button size="sm" variant="ghost" disabled={saving || generating} onClick={() => { setPrompt(initialPrompt); setEditing(false); }}>Cancel</Button>
    </div>
  </section>;
}