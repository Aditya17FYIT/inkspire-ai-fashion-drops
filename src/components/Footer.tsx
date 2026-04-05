import { Link } from "react-router-dom";

const Footer = () => (
  <footer className="border-t border-border bg-background py-12">
    <div className="container">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 className="font-display text-xl font-bold mb-3">
            <span className="text-primary">Ink</span>Spire
          </h3>
          <p className="text-sm text-muted-foreground max-w-xs">
            AI-designed streetwear, community-curated, produced on demand. Zero waste fashion for the future.
          </p>
        </div>
        <div>
          <h4 className="font-semibold mb-3 text-sm uppercase tracking-wider text-muted-foreground">Links</h4>
          <div className="space-y-2">
            <Link to="/gallery" className="block text-sm text-foreground hover:text-primary transition-colors">Gallery</Link>
            <Link to="/admin" className="block text-sm text-foreground hover:text-primary transition-colors">Admin</Link>
          </div>
        </div>
        <div>
          <h4 className="font-semibold mb-3 text-sm uppercase tracking-wider text-muted-foreground">Legal</h4>
          <p className="text-sm text-muted-foreground">© 2026 InkSpire. All rights reserved.</p>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
