import { useReservoirs } from "@/hooks/use-reservoirs";
import { useRivers } from "@/hooks/use-rivers";
import { SidebarLayout } from "@/components/SidebarLayout";
import { WaterMap } from "@/components/WaterMap";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Search, Droplets, Compass } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

export default function Home() {
  const { data: reservoirs, isLoading: loadingRes } = useReservoirs();
  const { data: rivers, isLoading: loadingRiv } = useRivers();

  const featuredStats = [
    { label: "Embalses Activos", value: reservoirs?.length || 0, icon: Droplets, color: "text-blue-500" },
    { label: "Tramos de Río", value: rivers?.length || 0, icon: Compass, color: "text-green-500" },
  ];

  return (
    <SidebarLayout
      rightPanel={
        (loadingRes || loadingRiv) 
          ? <div className="w-full h-full flex items-center justify-center bg-muted/20 text-muted-foreground animate-pulse">Cargando mapa...</div>
          : <WaterMap reservoirs={reservoirs || []} rivers={rivers || []} />
      }
    >
      <div className="space-y-8">
        {/* Hero Section of Sidebar */}
        <section className="space-y-4">
          <h2 className="text-2xl font-display font-bold text-foreground">
            Explora nuestros recursos hídricos
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Accede a información actualizada sobre el estado de embalses y ríos, consulta permisos de navegación y descubre zonas aptas para el baño.
          </p>
          
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input 
              className="pl-9 h-12 bg-muted/50 border-transparent focus:bg-white transition-all text-base rounded-xl" 
              placeholder="Buscar embalse, río o zona..."
            />
          </div>
        </section>

        {/* Quick Stats Grid */}
        <section className="grid grid-cols-2 gap-4">
          {loadingRes ? (
            <>
              <Skeleton className="h-24 rounded-xl" />
              <Skeleton className="h-24 rounded-xl" />
            </>
          ) : (
            featuredStats.map((stat, i) => (
              <div key={i} className="bg-muted/30 p-4 rounded-xl border border-border/50 hover:border-border transition-colors">
                <stat.icon className={`w-6 h-6 ${stat.color} mb-3`} />
                <div className="text-2xl font-display font-bold text-foreground">{stat.value}</div>
                <div className="text-xs font-medium text-muted-foreground uppercase tracking-wide">{stat.label}</div>
              </div>
            ))
          )}
        </section>

        {/* Featured Content / "Did you know?" */}
        <section>
          <div className="flex items-center justify-between mb-4">
             <h3 className="font-display font-bold text-lg">Destacado hoy</h3>
             <span className="text-xs font-medium text-primary cursor-pointer hover:underline">Ver todo</span>
          </div>
          
          <div className="space-y-4">
            {/* Simulated featured items */}
            <div className="group relative overflow-hidden rounded-xl bg-gradient-to-br from-primary to-primary/80 p-5 text-white shadow-lg shadow-primary/25 cursor-pointer hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300">
               <div className="relative z-10">
                 <h4 className="font-bold text-lg mb-1">Guía de Pesca 2025</h4>
                 <p className="text-primary-foreground/90 text-sm mb-3 max-w-[80%]">Nuevas regulaciones para la cuenca del Ebro y Tajo.</p>
                 <span className="text-xs font-bold bg-white/20 px-2 py-1 rounded backdrop-blur-sm">Leer artículo</span>
               </div>
               <Droplets className="absolute -bottom-4 -right-4 w-24 h-24 text-white/10 group-hover:scale-110 transition-transform duration-500" />
            </div>

            <div className="group p-5 rounded-xl border border-border bg-white hover:border-secondary/50 hover:shadow-md transition-all cursor-pointer">
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center text-secondary shrink-0">
                  <Compass className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-foreground">Rutas en Kayak</h4>
                  <p className="text-sm text-muted-foreground mt-1">Descubre los 5 mejores embalses para iniciarse en el piragüismo esta primavera.</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </SidebarLayout>
  );
}
