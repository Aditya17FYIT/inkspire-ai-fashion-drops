import { useState, useMemo } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import DesignCard from "@/components/DesignCard";
import { designs, Category } from "@/data/designs";

const tabs: { label: string; value: Category | "all" }[] = [
  { label: "All", value: "all" },
  { label: "Trending", value: "trending" },
  { label: "Festival", value: "festival" },
  { label: "Minimal", value: "minimal" },
  { label: "Anime", value: "anime" },
  { label: "Typography", value: "typography" },
];

const Gallery = () => {
  const [active, setActive] = useState<Category | "all">("all");

  const filtered = useMemo(() => {
    const list = active === "all" ? designs : designs.filter((d) => d.category === active);
    return [...list].sort((a, b) => b.likes + b.preorderCount - (a.likes + a.preorderCount));
  }, [active]);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container pt-24 pb-20">
        <h1 className="font-display text-4xl md:text-5xl font-bold mb-2">Design Gallery</h1>
        <p className="text-muted-foreground mb-8">Vote for your favorites. The community decides what gets produced.</p>

        <div className="flex gap-2 flex-wrap mb-8">
          {tabs.map((t) => (
            <button
              key={t.value}
              onClick={() => setActive(t.value)}
              className={`rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
                active === t.value
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-muted-foreground hover:text-foreground"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {filtered.map((d) => (
            <DesignCard key={d.id} design={d} />
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="text-center text-muted-foreground py-20">No designs in this category yet.</p>
        )}
      </div>
      <Footer />
    </div>
  );
};

export default Gallery;
