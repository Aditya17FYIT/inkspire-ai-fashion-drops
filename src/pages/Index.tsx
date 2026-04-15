import { Link } from "react-router-dom";
import { ArrowRight, Sparkles, Zap, Recycle, Users, Star, MapPin, ShoppingBag, Vote, Paintbrush } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import DesignCard from "@/components/DesignCard";
import { designs, testimonials, recentOrders, platformStats } from "@/data/designs";
import design1 from "@/assets/design1.jpg";
import design2 from "@/assets/design2.jpg";
import design5 from "@/assets/design5.jpg";

const heroImages = [design1, design2, design5];

const steps = [
  { icon: Sparkles, title: "AI Generates", desc: "Our algorithm dreams up unique designs you've never seen." },
  { icon: Users, title: "Community Votes", desc: "You and the community decide which designs deserve to exist." },
  { icon: Zap, title: "Production Starts", desc: "Once 20+ pre-orders hit, we put it into production." },
  { icon: Recycle, title: "Zero Waste", desc: "Only popular designs get made. No overstock, no waste." },
];

const Index = () => {
  const featured = designs.slice(0, 6);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-32 pb-20 md:pt-44 md:pb-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent" />
        <div className="container relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <span className="inline-block rounded-full bg-primary/10 border border-primary/20 px-4 py-1.5 text-xs font-semibold text-primary uppercase tracking-widest">
                Drop 004 — Live Now
              </span>
              <h1 className="font-display text-5xl md:text-7xl font-bold leading-[0.95] tracking-tight">
                Wear What the<br />
                <span className="text-gradient-neon">Algorithm</span><br />
                Dreamed
              </h1>
              <p className="text-lg text-muted-foreground max-w-md">
                AI-generated designs, community-curated, produced on demand. Fashion with zero waste and infinite imagination.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  to="/gallery"
                  className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-bold text-primary-foreground hover:bg-primary/90 transition-all glow-neon"
                >
                  Explore Designs
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/customize"
                  className="inline-flex items-center gap-2 rounded-lg border border-border px-6 py-3 text-sm font-bold text-foreground hover:bg-secondary transition-colors"
                >
                  <Paintbrush className="h-4 w-4" />
                  Customize Yours
                </Link>
              </div>
              {/* Live social proof ticker */}
              <div className="flex items-center gap-3 pt-2">
                <div className="flex -space-x-2">
                  {["🧑‍🎨", "👩‍💻", "🎧", "✨", "🔥"].map((e, i) => (
                    <span key={i} className="h-8 w-8 rounded-full bg-secondary border-2 border-background flex items-center justify-center text-sm">
                      {e}
                    </span>
                  ))}
                </div>
                <p className="text-sm text-muted-foreground">
                  <strong className="text-foreground">{platformStats.happyCustomers}+</strong> happy customers across <strong className="text-foreground">{platformStats.citiesServed}</strong> cities
                </p>
              </div>
            </div>

            <div className="relative grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="rounded-xl overflow-hidden animate-float" style={{ animationDelay: "0s" }}>
                  <img src={heroImages[0]} alt="AI Design" className="w-full aspect-[3/4] object-cover" width={384} height={512} />
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="rounded-xl overflow-hidden animate-float" style={{ animationDelay: "1s" }}>
                  <img src={heroImages[1]} alt="AI Design" className="w-full aspect-[3/4] object-cover" loading="lazy" width={384} height={512} />
                </div>
                <div className="rounded-xl overflow-hidden animate-float" style={{ animationDelay: "2s" }}>
                  <img src={heroImages[2]} alt="AI Design" className="w-full aspect-[3/4] object-cover" loading="lazy" width={384} height={512} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Platform Stats Banner */}
      <section className="border-y border-border bg-card/50 py-8">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { value: `${platformStats.totalDesigns}+`, label: "AI Designs Created" },
              { value: `${platformStats.totalPreorders.toLocaleString()}+`, label: "Pre-Orders Placed" },
              { value: `${(platformStats.totalCommunityMembers / 1000).toFixed(1)}K`, label: "Community Members" },
              { value: `${platformStats.designsInProduction}`, label: "Currently In Production" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="font-display text-3xl md:text-4xl font-bold text-primary">{stat.value}</p>
                <p className="text-xs md:text-sm text-muted-foreground mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 border-b border-border">
        <div className="container">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-center mb-4">How It Works</h2>
          <p className="text-center text-muted-foreground mb-12 max-w-lg mx-auto">
            From algorithm to your wardrobe in four simple steps.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((s, i) => (
              <div key={s.title} className="rounded-xl bg-card border border-border p-6 text-center card-hover">
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <s.icon className="h-6 w-6 text-primary" />
                </div>
                <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Step {i + 1}</span>
                <h3 className="font-display text-lg font-semibold mt-2 mb-2">{s.title}</h3>
                <p className="text-sm text-muted-foreground">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Drops */}
      <section className="py-20 border-b border-border">
        <div className="container">
          <div className="flex items-center justify-between mb-8">
            <h2 className="font-display text-3xl md:text-4xl font-bold">Featured Drops</h2>
            <Link to="/gallery" className="text-sm font-semibold text-primary hover:underline flex items-center gap-1">
              View All <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {featured.map((d) => (
              <DesignCard key={d.id} design={d} />
            ))}
          </div>
        </div>
      </section>

      {/* Live Order Ticker */}
      <section className="py-12 border-b border-border bg-card/30">
        <div className="container">
          <h3 className="font-display text-lg font-bold mb-4 flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
            Live Orders
          </h3>
          <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
            {recentOrders.map((order) => (
              <div key={order.id} className="flex-shrink-0 rounded-lg border border-border bg-card px-4 py-3 min-w-[220px]">
                <p className="text-sm font-semibold">{order.customerName} <span className="text-muted-foreground font-normal">ordered</span> {order.designTitle}</p>
                <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                  <MapPin className="h-3 w-3" /> {order.city} · Size {order.size} · {order.timeAgo}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 border-b border-border">
        <div className="container">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-center mb-4">What Our Community Says</h2>
          <p className="text-center text-muted-foreground mb-12">Real reviews from real InkSpire fans.</p>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.slice(0, 3).map((t) => (
              <div key={t.id} className="rounded-xl border border-border bg-card p-6 space-y-3">
                <div className="flex items-center gap-3">
                  <span className="h-10 w-10 rounded-full bg-secondary flex items-center justify-center text-lg">{t.avatar}</span>
                  <div>
                    <p className="text-sm font-semibold">{t.name}</p>
                    <p className="text-xs text-muted-foreground">on "{t.designTitle}"</p>
                  </div>
                </div>
                <div className="flex gap-0.5">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-sm text-muted-foreground">{t.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why InkSpire */}
      <section className="py-20 border-b border-border bg-card/50">
        <div className="container text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">Why InkSpire?</h2>
          <div className="grid md:grid-cols-3 gap-8 mt-12 max-w-4xl mx-auto">
            {[
              { emoji: "♻️", title: "Zero Waste", desc: "Only what sells gets produced. No landfill fashion here." },
              { emoji: "🔥", title: "Social Proof", desc: "Every design is battle-tested by the community before production." },
              { emoji: "⚡", title: "On-Demand", desc: "Fresh drops, made-to-order. Each piece feels exclusive." },
            ].map((item) => (
              <div key={item.title} className="space-y-3">
                <span className="text-4xl">{item.emoji}</span>
                <h3 className="font-display text-xl font-semibold">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA: Poll & Customize */}
      <section className="py-20">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-6">
            <Link to="/poll" className="group rounded-xl border border-border bg-card p-8 card-hover block">
              <Vote className="h-8 w-8 text-primary mb-4" />
              <h3 className="font-display text-2xl font-bold mb-2 group-hover:text-primary transition-colors">Vote in the Poll</h3>
              <p className="text-muted-foreground text-sm mb-4">Help decide what attire type we produce next. The community chooses, we make it happen.</p>
              <span className="text-sm font-semibold text-primary flex items-center gap-1">
                Cast your vote <ArrowRight className="h-4 w-4" />
              </span>
            </Link>
            <Link to="/customize" className="group rounded-xl border border-border bg-card p-8 card-hover block">
              <Paintbrush className="h-8 w-8 text-primary mb-4" />
              <h3 className="font-display text-2xl font-bold mb-2 group-hover:text-primary transition-colors">Personalize Your Own</h3>
              <p className="text-muted-foreground text-sm mb-4">Print your name, a favorite quote, or custom artwork on premium apparel. Starting at ₹499.</p>
              <span className="text-sm font-semibold text-primary flex items-center gap-1">
                Start customizing <ArrowRight className="h-4 w-4" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
