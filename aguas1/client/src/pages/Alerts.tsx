import { SidebarLayout } from "@/components/SidebarLayout";
import { WaterMap } from "@/components/WaterMap";
import { useReservoirs } from "@/hooks/use-reservoirs";
import { useRivers } from "@/hooks/use-rivers";
import { useAlerts } from "@/hooks/use-alerts";
import { AlertTriangle, Info, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { Skeleton } from "@/components/ui/skeleton";

export default function Alerts() {
  const { data: reservoirs } = useReservoirs();
  const { data: rivers } = useRivers();
  const { data: alerts, isLoading } = useAlerts();

  const getSeverityStyles = (severity: string) => {
    switch(severity) {
      case 'critical':
        return { 
          bg: 'bg-red-50', 
          border: 'border-red-100', 
          iconColor: 'text-red-600', 
          icon: AlertCircle 
        };
      case 'warning':
        return { 
          bg: 'bg-amber-50', 
          border: 'border-amber-100', 
          iconColor: 'text-amber-600', 
          icon: AlertTriangle 
        };
      default:
        return { 
          bg: 'bg-blue-50', 
          border: 'border-blue-100', 
          iconColor: 'text-blue-600', 
          icon: Info 
        };
    }
  };

  return (
    <SidebarLayout
      rightPanel={<WaterMap reservoirs={reservoirs || []} rivers={rivers || []} />}
    >
      <div className="space-y-6">
        <div className="mb-6">
          <h2 className="text-3xl font-display font-bold text-primary mb-2">Avisos y Alertas</h2>
          <p className="text-muted-foreground">Información oficial sobre incidencias, crecidas y restricciones en tiempo real.</p>
        </div>

        <div className="space-y-4">
          {isLoading ? (
             Array(3).fill(0).map((_, i) => (
               <Skeleton key={i} className="h-32 w-full rounded-xl" />
             ))
          ) : (
            alerts?.map((alert) => {
              const style = getSeverityStyles(alert.severity);
              const Icon = style.icon;
              
              return (
                <div 
                  key={alert.id}
                  className={cn(
                    "relative overflow-hidden p-5 rounded-xl border transition-all duration-300 hover:shadow-md",
                    style.bg,
                    style.border
                  )}
                >
                  <div className="flex gap-4">
                    <div className={cn("mt-1 p-2 rounded-lg bg-white/50 h-fit", style.iconColor)}>
                      <Icon className="w-5 h-5" />
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex justify-between items-start mb-1">
                        <h3 className={cn("font-bold text-lg", style.iconColor)}>
                          {alert.title}
                        </h3>
                        {alert.date && (
                          <span className="text-xs font-mono text-muted-foreground/80">
                            {new Date(alert.date).toLocaleDateString()}
                          </span>
                        )}
                      </div>
                      
                      {alert.affectedArea && (
                        <div className="mb-2 inline-block px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-white/50 text-foreground/70">
                          {alert.affectedArea}
                        </div>
                      )}
                      
                      <p className="text-sm text-foreground/80 leading-relaxed">
                        {alert.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </SidebarLayout>
  );
}
