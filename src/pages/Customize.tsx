import { useState } from "react";
import { Palette, Type, Shirt, Send, Sparkles } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

const garmentTypes = ["T-Shirt", "Hoodie", "Crop Top", "Joggers", "Jacket"];
const colorOptions = [
  { name: "Black", value: "hsl(0 0% 5%)" },
  { name: "White", value: "hsl(0 0% 95%)" },
  { name: "Navy", value: "hsl(220 60% 20%)" },
  { name: "Coral", value: "hsl(0 80% 60%)" },
  { name: "Neon Yellow", value: "hsl(65 100% 63%)" },
  { name: "Teal", value: "hsl(180 60% 40%)" },
];
const placementOptions = ["Front Center", "Back Center", "Left Chest", "Full Print", "Sleeve"];

const Customize = () => {
  const { toast } = useToast();
  const [garment, setGarment] = useState("T-Shirt");
  const [color, setColor] = useState("hsl(0 0% 5%)");
  const [placement, setPlacement] = useState("Front Center");
  const [customText, setCustomText] = useState("");
  const [description, setDescription] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (!name.trim() || !email.trim()) {
      toast({ title: "Please fill in your name and email", variant: "destructive" });
      return;
    }
    if (!customText.trim() && !description.trim()) {
      toast({ title: "Add some custom text or a design description", variant: "destructive" });
      return;
    }
    setSubmitted(true);
    toast({ title: "Custom order submitted! 🎉", description: "We'll get back to you within 24 hours." });
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container pt-24 pb-20 flex items-center justify-center min-h-[80vh]">
          <div className="text-center space-y-4 max-w-md">
            <div className="mx-auto h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
              <Sparkles className="h-8 w-8 text-primary" />
            </div>
            <h1 className="font-display text-3xl font-bold">Order Received!</h1>
            <p className="text-muted-foreground">
              Our design team will review your customization request and send you a mockup within 24 hours. Check your email at <strong className="text-foreground">{email}</strong>.
            </p>
            <p className="text-sm text-muted-foreground">Custom orders start at ₹499 • 5-7 day delivery</p>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container pt-24 pb-20">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <span className="inline-block rounded-full bg-primary/10 border border-primary/20 px-4 py-1.5 text-xs font-semibold text-primary uppercase tracking-widest mb-4">
              Make It Yours
            </span>
            <h1 className="font-display text-4xl md:text-5xl font-bold mb-3">Personalized Customization</h1>
            <p className="text-muted-foreground text-lg max-w-md mx-auto">
              Print your name, a quote, custom artwork, or anything you dream up on premium apparel.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Config panel */}
            <div className="space-y-6">
              {/* Garment type */}
              <div>
                <label className="text-sm font-semibold mb-3 flex items-center gap-2">
                  <Shirt className="h-4 w-4 text-primary" /> Garment Type
                </label>
                <div className="flex flex-wrap gap-2 mt-2">
                  {garmentTypes.map((g) => (
                    <button
                      key={g}
                      onClick={() => setGarment(g)}
                      className={`rounded-lg px-4 py-2 text-sm font-semibold border transition-colors ${
                        garment === g
                          ? "border-primary bg-primary/10 text-primary"
                          : "border-border text-muted-foreground hover:text-foreground hover:border-foreground/20"
                      }`}
                    >
                      {g}
                    </button>
                  ))}
                </div>
              </div>

              {/* Base color */}
              <div>
                <label className="text-sm font-semibold mb-3 flex items-center gap-2">
                  <Palette className="h-4 w-4 text-primary" /> Base Color
                </label>
                <div className="flex gap-3 mt-2">
                  {colorOptions.map((c) => (
                    <button
                      key={c.name}
                      title={c.name}
                      onClick={() => setColor(c.value)}
                      className={`h-10 w-10 rounded-full border-2 transition-transform ${
                        color === c.value ? "border-primary scale-110" : "border-border"
                      }`}
                      style={{ backgroundColor: c.value }}
                    />
                  ))}
                </div>
              </div>

              {/* Placement */}
              <div>
                <label className="text-sm font-semibold mb-3 block">Print Placement</label>
                <div className="flex flex-wrap gap-2 mt-2">
                  {placementOptions.map((p) => (
                    <button
                      key={p}
                      onClick={() => setPlacement(p)}
                      className={`rounded-lg px-3 py-1.5 text-xs font-semibold border transition-colors ${
                        placement === p
                          ? "border-primary bg-primary/10 text-primary"
                          : "border-border text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>

              {/* Custom text */}
              <div>
                <label className="text-sm font-semibold mb-2 flex items-center gap-2">
                  <Type className="h-4 w-4 text-primary" /> Custom Text (name, quote, etc.)
                </label>
                <Input
                  value={customText}
                  onChange={(e) => setCustomText(e.target.value)}
                  placeholder="e.g. 'Stay Curious' or your name"
                  maxLength={80}
                  className="mt-2"
                />
                <p className="text-xs text-muted-foreground mt-1">{customText.length}/80 characters</p>
              </div>

              {/* Design description */}
              <div>
                <label className="text-sm font-semibold mb-2 block">Design Description (optional)</label>
                <Textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe any specific artwork, theme, or style you want..."
                  maxLength={300}
                  className="mt-2"
                />
                <p className="text-xs text-muted-foreground mt-1">{description.length}/300 characters</p>
              </div>
            </div>

            {/* Preview + submit */}
            <div className="space-y-6">
              {/* Live preview mockup */}
              <div
                className="rounded-xl border border-border aspect-[3/4] flex flex-col items-center justify-center relative overflow-hidden"
                style={{ backgroundColor: color }}
              >
                <div className="absolute inset-0 flex flex-col items-center justify-center p-8">
                  {customText ? (
                    <p
                      className="font-display text-2xl md:text-3xl font-bold text-center break-words max-w-[80%]"
                      style={{ color: color === "hsl(0 0% 95%)" ? "hsl(0 0% 10%)" : "hsl(0 0% 95%)" }}
                    >
                      {customText}
                    </p>
                  ) : (
                    <p className="text-sm font-medium opacity-40" style={{ color: color === "hsl(0 0% 95%)" ? "hsl(0 0% 10%)" : "hsl(0 0% 95%)" }}>
                      Your text preview appears here
                    </p>
                  )}
                </div>
                <div className="absolute bottom-3 right-3 rounded-md bg-background/80 backdrop-blur px-2 py-1 text-[10px] font-bold text-muted-foreground">
                  {garment} • {placement}
                </div>
              </div>

              {/* Contact info */}
              <div className="space-y-3">
                <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" maxLength={50} />
                <Input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email address" type="email" maxLength={100} />
              </div>

              <button
                onClick={handleSubmit}
                className="w-full rounded-lg bg-primary px-6 py-3.5 text-sm font-bold text-primary-foreground hover:bg-primary/90 transition-all glow-neon flex items-center justify-center gap-2"
              >
                <Send className="h-4 w-4" /> Submit Custom Order — From ₹499
              </button>

              <p className="text-xs text-center text-muted-foreground">
                Our team will create a mockup and send it to you for approval before production. No payment needed until you approve.
              </p>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Customize;
