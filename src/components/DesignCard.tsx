import { Heart, MessageCircle, ShoppingBag } from "lucide-react";
import { Link } from "react-router-dom";
import { Design } from "@/data/designs";
import { useState } from "react";

interface DesignCardProps {
  design: Design;
}

const DesignCard = ({ design }: DesignCardProps) => {
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(design.likes);
  const [animating, setAnimating] = useState(false);

  const handleLike = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!liked) {
      setLiked(true);
      setLikeCount((c) => c + 1);
    } else {
      setLiked(false);
      setLikeCount((c) => c - 1);
    }
    setAnimating(true);
    setTimeout(() => setAnimating(false), 400);
  };

  return (
    <Link to={`/design/${design.id}`} className="group block">
      <div className="card-hover rounded-xl overflow-hidden bg-card border border-border">
        <div className="relative aspect-[3/4] overflow-hidden">
          <img
            src={design.image}
            alt={design.title}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          {design.status === "in_production" && (
            <span className="absolute top-3 left-3 rounded-md bg-primary px-2.5 py-1 text-xs font-bold text-primary-foreground">
              IN PRODUCTION
            </span>
          )}
          {design.status === "sold_out" && (
            <span className="absolute top-3 left-3 rounded-md bg-accent px-2.5 py-1 text-xs font-bold text-accent-foreground">
              SOLD OUT
            </span>
          )}
        </div>

        <div className="p-4 space-y-3">
          <h3 className="font-display font-semibold text-lg text-foreground">{design.title}</h3>

          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <button
              onClick={handleLike}
              className="flex items-center gap-1.5 hover:text-accent transition-colors"
            >
              <Heart
                className={`h-4 w-4 transition-colors ${liked ? "fill-accent text-accent" : ""} ${animating ? "animate-pulse-like" : ""}`}
              />
              {likeCount}
            </button>
            <span className="flex items-center gap-1.5">
              <MessageCircle className="h-4 w-4" />
              {design.comments}
            </span>
            <span className="flex items-center gap-1.5">
              <ShoppingBag className="h-4 w-4" />
              {design.preorderCount}
            </span>
          </div>

          <div className="flex gap-2 flex-wrap">
            {design.tags.slice(0, 3).map((tag) => (
              <span key={tag} className="rounded-md bg-secondary px-2 py-0.5 text-xs font-medium text-muted-foreground">
                #{tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Link>
  );
};

export default DesignCard;
