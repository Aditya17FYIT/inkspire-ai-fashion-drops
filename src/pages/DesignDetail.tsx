import { useParams, Link, useNavigate } from "react-router-dom";
import { Heart, Share2, ArrowLeft, ShoppingBag, MessageCircle, Pencil, Sparkles, Loader2 } from "lucide-react";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import DesignCard from "@/components/DesignCard";
import { designs } from "@/data/designs";
import { Textarea } from "@/components/ui/textarea";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

const sizes = ["S", "M", "L", "XL", "XXL"];

const DesignDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const design = designs.find((d) => d.id === id);
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(design?.likes ?? 0);
  const [selectedSize, setSelectedSize] = useState("M");
  const [animating, setAnimating] = useState(false);

  // Editable prompt state
  const [isEditingPrompt, setIsEditingPrompt] = useState(false);
  const [editedPrompt, setEditedPrompt] = useState(design?.prompt ?? "");
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [currentPrompt, setCurrentPrompt] = useState(design?.prompt ?? "");

  if (!design) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-muted-foreground">Design not found.</p>
      </div>
    );
  }

  const progress = Math.min((design.preorderCount / 20) * 100, 100);
  const related = designs.filter((d) => d.id !== design.id).slice(0, 3);
  const displayImage = generatedImage || design.image;

  const handleLike = () => {
    setLiked(!liked);
    setLikeCount((c) => (liked ? c - 1 : c + 1));
    setAnimating(true);
    setTimeout(() => setAnimating(false), 400);
  };

  const handlePreOrder = () => {
    navigate(`/checkout?design=${design.id}&size=${selectedSize}`);
  };

  const handleGenerateDesign = async () => {
    if (!editedPrompt.trim()) {
      toast({ title: "Prompt required", description: "Please enter a design prompt.", variant: "destructive" });
      return;
    }

    setIsGenerating(true);
    try {
      const { data, error } = await supabase.functions.invoke("generate-design", {
        body: { prompt: editedPrompt.trim() },
      });

      if (error) throw error;

      if (data?.error) {
        toast({ title: "Generation failed", description: data.error, variant: "destructive" });
        return;
      }

      if (data?.imageUrl) {
        setGeneratedImage(data.imageUrl);
        setCurrentPrompt(editedPrompt);
        setIsEditingPrompt(false);
        toast({ title: "Design generated! ✨", description: "Your custom AI design is ready." });
      }
    } catch (err: any) {
      console.error("Generate error:", err);
      toast({
        title: "Generation failed",
        description: err?.message || "Something went wrong. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container pt-24 pb-20">
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-6 transition-colors">
          <ArrowLeft className="h-4 w-4" /> Back
        </button>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {/* Image */}
          <div className="rounded-xl overflow-hidden bg-card border border-border relative">
            <img src={displayImage} alt={design.title} className="w-full aspect-[3/4] object-cover" width={768} height={1024} />
            {isGenerating && (
              <div className="absolute inset-0 bg-background/80 backdrop-blur-sm flex flex-col items-center justify-center gap-3">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
                <p className="text-sm font-semibold text-primary">Generating your design…</p>
              </div>
            )}
            {generatedImage && (
              <div className="absolute top-3 left-3 rounded-md bg-primary/90 px-2.5 py-1 text-xs font-bold text-primary-foreground">
                AI Generated ✨
              </div>
            )}
          </div>

          {/* Info */}
          <div className="space-y-6">
            <div>
              <div className="flex gap-2 flex-wrap mb-3">
                {design.tags.map((tag) => (
                  <span key={tag} className="rounded-md bg-secondary px-2.5 py-1 text-xs font-medium text-muted-foreground">#{tag}</span>
                ))}
                {design.status === "in_production" && (
                  <span className="rounded-md bg-primary/20 px-2.5 py-1 text-xs font-bold text-primary">IN PRODUCTION</span>
                )}
              </div>
              <h1 className="font-display text-3xl md:text-4xl font-bold">{design.title}</h1>
            </div>

            {/* AI Prompt — Editable */}
            <div className="rounded-lg bg-secondary border border-border p-4">
              <div className="flex items-center justify-between mb-2">
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">AI Prompt</p>
                {!isEditingPrompt ? (
                  <button
                    onClick={() => { setIsEditingPrompt(true); setEditedPrompt(currentPrompt); }}
                    className="flex items-center gap-1.5 text-xs font-semibold text-primary hover:text-primary/80 transition-colors"
                  >
                    <Pencil className="h-3 w-3" /> Edit & Regenerate
                  </button>
                ) : (
                  <button
                    onClick={() => setIsEditingPrompt(false)}
                    className="text-xs font-semibold text-muted-foreground hover:text-foreground transition-colors"
                  >
                    Cancel
                  </button>
                )}
              </div>

              {isEditingPrompt ? (
                <div className="space-y-3">
                  <Textarea
                    value={editedPrompt}
                    onChange={(e) => setEditedPrompt(e.target.value)}
                    placeholder="Describe your dream design..."
                    className="bg-background/50 border-border font-mono text-sm min-h-[80px] resize-none"
                  />
                  <button
                    onClick={handleGenerateDesign}
                    disabled={isGenerating || !editedPrompt.trim()}
                    className="w-full rounded-lg bg-primary px-4 py-2.5 text-sm font-bold text-primary-foreground hover:bg-primary/90 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {isGenerating ? (
                      <><Loader2 className="h-4 w-4 animate-spin" /> Generating…</>
                    ) : (
                      <><Sparkles className="h-4 w-4" /> Generate Design</>
                    )}
                  </button>
                </div>
              ) : (
                <p className="text-sm font-mono text-foreground">{currentPrompt}</p>
              )}
            </div>

            {/* Actions */}
            <div className="flex items-center gap-4">
              <button onClick={handleLike} className="flex items-center gap-2 rounded-lg bg-secondary px-4 py-2.5 text-sm font-semibold hover:bg-secondary/80 transition-colors">
                <Heart className={`h-4 w-4 ${liked ? "fill-accent text-accent" : ""} ${animating ? "animate-pulse-like" : ""}`} />
                {likeCount}
              </button>
              <button className="flex items-center gap-2 rounded-lg bg-secondary px-4 py-2.5 text-sm font-semibold hover:bg-secondary/80 transition-colors">
                <Share2 className="h-4 w-4" /> Share
              </button>
              <span className="flex items-center gap-2 text-sm text-muted-foreground">
                <MessageCircle className="h-4 w-4" /> {design.comments} comments
              </span>
            </div>

            {/* Pre-order progress */}
            <div className="rounded-lg bg-card border border-border p-4 space-y-3">
              <div className="flex justify-between text-sm">
                <span className="font-semibold">{design.preorderCount} pre-orders</span>
                <span className="text-muted-foreground">Production at 20</span>
              </div>
              <div className="h-2 rounded-full bg-secondary overflow-hidden">
                <div
                  className="h-full rounded-full bg-primary transition-all duration-500"
                  style={{ width: `${progress}%` }}
                />
              </div>
              {progress >= 100 && (
                <p className="text-xs font-semibold text-primary">🎉 Production threshold reached!</p>
              )}
            </div>

            {/* Size selector */}
            <div>
              <p className="text-sm font-semibold mb-3">Select Size</p>
              <div className="flex gap-2">
                {sizes.map((s) => (
                  <button
                    key={s}
                    onClick={() => setSelectedSize(s)}
                    className={`rounded-lg px-4 py-2 text-sm font-semibold border transition-colors ${
                      selectedSize === s
                        ? "border-primary bg-primary/10 text-primary"
                        : "border-border text-muted-foreground hover:text-foreground hover:border-foreground/20"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* CTA */}
            <button
              onClick={handlePreOrder}
              disabled={design.status === "sold_out"}
              className="w-full rounded-lg bg-primary px-6 py-3.5 text-sm font-bold text-primary-foreground hover:bg-primary/90 transition-all glow-neon disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              <ShoppingBag className="h-4 w-4" />
              {design.status === "sold_out" ? "Sold Out" : "Pre-Order — ₹99 Token Advance"}
            </button>
          </div>
        </div>

        {/* Related */}
        {related.length > 0 && (
          <div className="mt-20">
            <h2 className="font-display text-2xl font-bold mb-6">You Might Also Like</h2>
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
              {related.map((d) => (
                <DesignCard key={d.id} design={d} />
              ))}
            </div>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
};

export default DesignDetail;
