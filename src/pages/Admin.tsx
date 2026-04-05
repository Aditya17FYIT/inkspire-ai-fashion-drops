import { useState } from "react";
import Navbar from "@/components/Navbar";
import { designs as initialDesigns, Design, DesignStatus } from "@/data/designs";
import { ArrowUpDown } from "lucide-react";

const statusOptions: DesignStatus[] = ["draft", "live", "in_production", "sold_out"];
const statusColors: Record<DesignStatus, string> = {
  draft: "bg-secondary text-muted-foreground",
  live: "bg-primary/20 text-primary",
  in_production: "bg-accent/20 text-accent",
  sold_out: "bg-secondary text-muted-foreground",
};

const Admin = () => {
  const [data, setData] = useState<Design[]>(initialDesigns);
  const [sortKey, setSortKey] = useState<"likes" | "preorderCount">("likes");
  const [filterStatus, setFilterStatus] = useState<DesignStatus | "all">("all");

  const filtered = data
    .filter((d) => filterStatus === "all" || d.status === filterStatus)
    .sort((a, b) => b[sortKey] - a[sortKey]);

  const updateStatus = (id: string, status: DesignStatus) => {
    setData((prev) => prev.map((d) => (d.id === id ? { ...d, status } : d)));
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container pt-24 pb-20">
        <h1 className="font-display text-3xl font-bold mb-2">Admin Dashboard</h1>
        <p className="text-muted-foreground mb-8">Manage designs, track stats, and control production.</p>

        <div className="flex flex-wrap gap-3 mb-6">
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value as DesignStatus | "all")}
            className="rounded-lg bg-secondary border border-border px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          >
            <option value="all">All Statuses</option>
            {statusOptions.map((s) => (
              <option key={s} value={s}>{s.replace("_", " ").toUpperCase()}</option>
            ))}
          </select>

          <button
            onClick={() => setSortKey(sortKey === "likes" ? "preorderCount" : "likes")}
            className="flex items-center gap-2 rounded-lg bg-secondary border border-border px-3 py-2 text-sm text-foreground hover:bg-secondary/80 transition-colors"
          >
            <ArrowUpDown className="h-4 w-4" />
            Sort by {sortKey === "likes" ? "Pre-orders" : "Likes"}
          </button>
        </div>

        <div className="rounded-xl border border-border overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-secondary/50 border-b border-border">
                <tr>
                  <th className="text-left px-4 py-3 font-semibold text-muted-foreground">Design</th>
                  <th className="text-left px-4 py-3 font-semibold text-muted-foreground hidden md:table-cell">Category</th>
                  <th className="text-right px-4 py-3 font-semibold text-muted-foreground">Likes</th>
                  <th className="text-right px-4 py-3 font-semibold text-muted-foreground">Pre-orders</th>
                  <th className="text-left px-4 py-3 font-semibold text-muted-foreground">Status</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((d) => (
                  <tr key={d.id} className="border-b border-border last:border-0 hover:bg-secondary/30 transition-colors">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <img src={d.image} alt={d.title} className="w-10 h-10 rounded-md object-cover" loading="lazy" />
                        <span className="font-semibold text-foreground">{d.title}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-muted-foreground capitalize hidden md:table-cell">{d.category}</td>
                    <td className="px-4 py-3 text-right font-mono">{d.likes}</td>
                    <td className="px-4 py-3 text-right font-mono">{d.preorderCount}</td>
                    <td className="px-4 py-3">
                      <select
                        value={d.status}
                        onChange={(e) => updateStatus(d.id, e.target.value as DesignStatus)}
                        className={`rounded-md px-2.5 py-1 text-xs font-bold border-0 focus:outline-none focus:ring-2 focus:ring-ring ${statusColors[d.status]}`}
                      >
                        {statusOptions.map((s) => (
                          <option key={s} value={s}>{s.replace("_", " ").toUpperCase()}</option>
                        ))}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Admin;
