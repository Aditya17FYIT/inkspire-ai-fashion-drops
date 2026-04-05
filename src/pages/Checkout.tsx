import { useSearchParams, Link } from "react-router-dom";
import { useState } from "react";
import { ArrowLeft, CheckCircle } from "lucide-react";
import Navbar from "@/components/Navbar";
import { designs } from "@/data/designs";

const sizes = ["S", "M", "L", "XL", "XXL"];

const Checkout = () => {
  const [params] = useSearchParams();
  const designId = params.get("design") || "1";
  const initialSize = params.get("size") || "M";
  const design = designs.find((d) => d.id === designId) || designs[0];

  const [size, setSize] = useState(initialSize);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<"upi" | "card">("upi");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container pt-32 pb-20 flex flex-col items-center text-center">
          <CheckCircle className="h-16 w-16 text-primary mb-6" />
          <h1 className="font-display text-3xl font-bold mb-3">Pre-Order Confirmed!</h1>
          <p className="text-muted-foreground mb-2 max-w-md">
            Thank you, {name}! Your pre-order for <strong className="text-foreground">{design.title}</strong> (Size {size}) has been placed.
          </p>
          <p className="text-sm text-muted-foreground mb-8">
            Estimated delivery: 2–3 weeks after production starts. We'll email you at {email}.
          </p>
          <Link to="/gallery" className="rounded-lg bg-primary px-6 py-3 text-sm font-bold text-primary-foreground hover:bg-primary/90 transition-colors">
            Back to Gallery
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container pt-24 pb-20 max-w-2xl">
        <Link to={`/design/${design.id}`} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-6 transition-colors">
          <ArrowLeft className="h-4 w-4" /> Back to design
        </Link>

        <h1 className="font-display text-3xl font-bold mb-8">Pre-Order</h1>

        <div className="rounded-xl bg-card border border-border p-4 flex gap-4 mb-8">
          <img src={design.image} alt={design.title} className="w-20 h-20 rounded-lg object-cover" loading="lazy" />
          <div>
            <h3 className="font-display font-semibold">{design.title}</h3>
            <p className="text-sm text-muted-foreground">Token advance</p>
            <p className="font-display font-bold text-primary text-lg">₹99</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Size */}
          <div>
            <label className="text-sm font-semibold mb-2 block">Size</label>
            <div className="flex gap-2">
              {sizes.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSize(s)}
                  className={`rounded-lg px-4 py-2 text-sm font-semibold border transition-colors ${
                    size === s
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div className="grid gap-4">
            <div>
              <label className="text-sm font-semibold mb-1 block">Full Name</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-lg bg-secondary border border-border px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                placeholder="Your name"
              />
            </div>
            <div>
              <label className="text-sm font-semibold mb-1 block">Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-lg bg-secondary border border-border px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label className="text-sm font-semibold mb-1 block">Phone</label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full rounded-lg bg-secondary border border-border px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                placeholder="+91 98765 43210"
              />
            </div>
          </div>

          {/* Payment */}
          <div>
            <label className="text-sm font-semibold mb-2 block">Payment Method</label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setPaymentMethod("upi")}
                className={`rounded-lg border p-4 text-center text-sm font-semibold transition-colors ${
                  paymentMethod === "upi"
                    ? "border-primary bg-primary/10 text-primary"
                    : "border-border text-muted-foreground hover:text-foreground"
                }`}
              >
                UPI
              </button>
              <button
                type="button"
                onClick={() => setPaymentMethod("card")}
                className={`rounded-lg border p-4 text-center text-sm font-semibold transition-colors ${
                  paymentMethod === "card"
                    ? "border-primary bg-primary/10 text-primary"
                    : "border-border text-muted-foreground hover:text-foreground"
                }`}
              >
                Card
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-primary px-6 py-3.5 text-sm font-bold text-primary-foreground hover:bg-primary/90 transition-all glow-neon"
          >
            Pay ₹99 — Confirm Pre-Order
          </button>
        </form>
      </div>
    </div>
  );
};

export default Checkout;
