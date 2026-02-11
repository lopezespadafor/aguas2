import { Grant } from "@shared/schema";
import { Calendar, MapPin, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

export function GrantCard({ grant }: { grant: Grant }) {
  const isExpired = grant.deadline ? new Date(grant.deadline) < new Date() : false;

  return (
    <div className="group bg-white rounded-xl border border-border p-5 hover:border-primary/50 hover:shadow-lg transition-all duration-300">
      <div className="flex justify-between items-start gap-4">
        <div>
           <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
             <span className="flex items-center bg-muted px-2 py-0.5 rounded-full">
               <MapPin className="w-3 h-3 mr-1" />
               {grant.region}
             </span>
             {grant.municipality && (
               <span className="hidden sm:inline-block text-muted-foreground/60">• {grant.municipality}</span>
             )}
           </div>
           <h3 className="font-display font-bold text-lg text-foreground group-hover:text-primary transition-colors line-clamp-2">
             {grant.title}
           </h3>
        </div>
        {grant.deadline && (
           <div className={`text-xs font-mono font-bold px-2 py-1 rounded border ${isExpired ? 'bg-red-50 text-red-600 border-red-100' : 'bg-green-50 text-green-700 border-green-100'}`}>
             {new Date(grant.deadline).toLocaleDateString()}
           </div>
        )}
      </div>

      <p className="mt-3 text-sm text-muted-foreground line-clamp-3 leading-relaxed">
        {grant.description}
      </p>

      <div className="mt-5 flex items-center justify-between">
        <span className="text-xs font-semibold uppercase tracking-wider text-secondary">
          {grant.activityType}
        </span>
        <Button 
          variant="outline" 
          size="sm" 
          className="group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary transition-colors"
          asChild
        >
          <a href={grant.link} target="_blank" rel="noopener noreferrer">
            Ver Detalles <ExternalLink className="w-3 h-3 ml-2" />
          </a>
        </Button>
      </div>
    </div>
  );
}
