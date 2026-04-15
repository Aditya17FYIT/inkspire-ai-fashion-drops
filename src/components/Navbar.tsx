import { Link } from "react-router-dom";
import { ShoppingBag, Menu, X, Vote, Paintbrush } from "lucide-react";
import { useState } from "react";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-background/80 backdrop-blur-xl">
      <div className="container flex h-16 items-center justify-between">
        <Link to="/" className="font-display text-2xl font-bold tracking-tight">
          <span className="text-primary">Ink</span>Spire
        </Link>

        <div className="hidden md:flex items-center gap-8">
          <Link to="/gallery" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Gallery</Link>
          <Link to="/poll" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Poll</Link>
          <Link to="/customize" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Customize</Link>
          <Link to="/admin" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Admin</Link>
        </div>

        <div className="hidden md:flex items-center gap-3">
          <Link to="/customize" className="inline-flex items-center gap-2 rounded-lg border border-border px-4 py-2 text-sm font-semibold text-foreground hover:bg-secondary transition-colors">
            <Paintbrush className="h-4 w-4" />
            Customize
          </Link>
          <Link to="/gallery" className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors">
            <ShoppingBag className="h-4 w-4" />
            Pre-Order
          </Link>
        </div>

        <button onClick={() => setOpen(!open)} className="md:hidden text-foreground">
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-border bg-background p-4 space-y-3">
          <Link to="/gallery" onClick={() => setOpen(false)} className="block text-sm font-medium text-muted-foreground">Gallery</Link>
          <Link to="/poll" onClick={() => setOpen(false)} className="block text-sm font-medium text-muted-foreground">Poll</Link>
          <Link to="/customize" onClick={() => setOpen(false)} className="block text-sm font-medium text-muted-foreground">Customize</Link>
          <Link to="/admin" onClick={() => setOpen(false)} className="block text-sm font-medium text-muted-foreground">Admin</Link>
          <Link to="/gallery" onClick={() => setOpen(false)} className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">
            <ShoppingBag className="h-4 w-4" />
            Pre-Order
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
