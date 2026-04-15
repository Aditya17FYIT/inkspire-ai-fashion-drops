import { useState } from "react";
import { BarChart3, Check, TrendingUp } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { pollOptions, PollOption } from "@/data/designs";

const Poll = () => {
  const [votes, setVotes] = useState<Record<string, number>>(
    Object.fromEntries(pollOptions.map((o) => [o.id, o.votes]))
  );
  const [voted, setVoted] = useState<string | null>(null);

  const totalVotes = Object.values(votes).reduce((a, b) => a + b, 0);

  const handleVote = (id: string) => {
    if (voted) return;
    setVotes((prev) => ({ ...prev, [id]: prev[id] + 1 }));
    setVoted(id);
  };

  const sorted = [...pollOptions].sort((a, b) => (votes[b.id] ?? 0) - (votes[a.id] ?? 0));

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container pt-24 pb-20">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <span className="inline-block rounded-full bg-primary/10 border border-primary/20 px-4 py-1.5 text-xs font-semibold text-primary uppercase tracking-widest mb-4">
              Community Poll
            </span>
            <h1 className="font-display text-4xl md:text-5xl font-bold mb-3">
              What Should We Make Next?
            </h1>
            <p className="text-muted-foreground text-lg max-w-md mx-auto">
              Vote for the attire type you want to see with AI-generated designs. The winner gets mass-produced!
            </p>
          </div>

          {/* Live stats */}
          <div className="flex justify-center gap-6 mb-10">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <BarChart3 className="h-4 w-4 text-primary" />
              <span><strong className="text-foreground">{totalVotes.toLocaleString()}</strong> total votes</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <TrendingUp className="h-4 w-4 text-primary" />
              <span>Poll closes in <strong className="text-foreground">3 days</strong></span>
            </div>
          </div>

          {/* Poll options */}
          <div className="space-y-4">
            {sorted.map((option) => {
              const count = votes[option.id] ?? 0;
              const pct = totalVotes > 0 ? Math.round((count / totalVotes) * 100) : 0;
              const isSelected = voted === option.id;
              const isLeading = sorted[0].id === option.id;

              return (
                <button
                  key={option.id}
                  onClick={() => handleVote(option.id)}
                  disabled={!!voted}
                  className={`w-full text-left rounded-xl border p-5 transition-all relative overflow-hidden ${
                    isSelected
                      ? "border-primary bg-primary/5"
                      : voted
                        ? "border-border bg-card opacity-80"
                        : "border-border bg-card hover:border-primary/40 hover:bg-card/80 cursor-pointer"
                  }`}
                >
                  {/* Progress bar background */}
                  {voted && (
                    <div
                      className="absolute inset-y-0 left-0 bg-primary/10 transition-all duration-700"
                      style={{ width: `${pct}%` }}
                    />
                  )}

                  <div className="relative flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <span className="text-3xl">{option.emoji}</span>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-display font-bold text-lg">{option.label}</span>
                          {isLeading && voted && (
                            <span className="rounded-full bg-primary/20 px-2 py-0.5 text-[10px] font-bold text-primary uppercase">Leading</span>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground">{option.description}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      {voted && (
                        <span className="text-sm font-bold text-foreground">{pct}%</span>
                      )}
                      {isSelected && (
                        <div className="h-6 w-6 rounded-full bg-primary flex items-center justify-center">
                          <Check className="h-3.5 w-3.5 text-primary-foreground" />
                        </div>
                      )}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {voted && (
            <p className="text-center text-sm text-muted-foreground mt-6">
              Thanks for voting! Results update in real time. 🎉
            </p>
          )}

          {/* Info card */}
          <div className="mt-12 rounded-xl border border-border bg-card p-6 text-center">
            <h3 className="font-display text-lg font-bold mb-2">How does this work?</h3>
            <p className="text-sm text-muted-foreground max-w-lg mx-auto">
              Every month we run a community poll. The winning attire category gets a full collection of AI-generated designs produced and shipped. Your vote directly shapes what we make — no wasted inventory, only what the community wants.
            </p>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Poll;
