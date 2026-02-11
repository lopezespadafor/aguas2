import { SidebarLayout } from "@/components/SidebarLayout";
import { WaterMap } from "@/components/WaterMap";
import { useReservoirs } from "@/hooks/use-reservoirs";
import { useRivers } from "@/hooks/use-rivers";
import { useGrants } from "@/hooks/use-grants";
import { GrantCard } from "@/components/GrantCard";
import { Skeleton } from "@/components/ui/skeleton";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useState } from "react";
import { FilterX } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Grants() {
  const { data: reservoirs } = useReservoirs();
  const { data: rivers } = useRivers();
  
  const [region, setRegion] = useState<string>("");
  const [activity, setActivity] = useState<string>("");

  // Only pass filters if they have values
  const filters = {
    ...(region && region !== "all" && { region }),
    ...(activity && activity !== "all" && { activityType: activity })
  };

  const { data: grants, isLoading } = useGrants(Object.keys(filters).length ? filters : undefined);

  const clearFilters = () => {
    setRegion("");
    setActivity("");
  };

  return (
    <SidebarLayout
      rightPanel={<WaterMap reservoirs={reservoirs || []} rivers={rivers || []} />}
    >
      <div className="space-y-6">
        <header>
          <h2 className="text-3xl font-display font-bold text-primary mb-2">Ayudas y Subvenciones</h2>
          <p className="text-muted-foreground">Encuentra financiación para proyectos de riego, seguridad de presas y restauración fluvial.</p>
        </header>

        {/* Filters */}
        <div className="p-4 bg-white rounded-xl border border-border shadow-sm space-y-3">
          <h3 className="text-xs font-bold uppercase text-muted-foreground tracking-wider mb-2">Filtrar resultados</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Select value={region} onValueChange={setRegion}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Comunidad Autónoma" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todas las regiones</SelectItem>
                <SelectItem value="Andalucía">Andalucía</SelectItem>
                <SelectItem value="Aragón">Aragón</SelectItem>
                <SelectItem value="Castilla y León">Castilla y León</SelectItem>
                <SelectItem value="Extremadura">Extremadura</SelectItem>
              </SelectContent>
            </Select>

            <Select value={activity} onValueChange={setActivity}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Tipo de Actividad" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todas las actividades</SelectItem>
                <SelectItem value="riego">Modernización de Riego</SelectItem>
                <SelectItem value="seguridad">Seguridad de Presas</SelectItem>
                <SelectItem value="restauracion">Restauración Fluvial</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          {(region || activity) && (
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={clearFilters}
              className="w-full text-muted-foreground hover:text-foreground h-8"
            >
              <FilterX className="w-3 h-3 mr-2" /> Limpiar filtros
            </Button>
          )}
        </div>

        {/* Results List */}
        <div className="space-y-4">
          {isLoading ? (
            Array(3).fill(0).map((_, i) => (
              <div key={i} className="p-6 border rounded-xl space-y-3">
                <Skeleton className="h-6 w-3/4" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-1/2" />
              </div>
            ))
          ) : grants?.length === 0 ? (
            <div className="text-center py-12 px-4 bg-muted/30 rounded-xl border border-dashed border-border">
              <p className="text-muted-foreground font-medium">No se encontraron ayudas con estos filtros.</p>
              <Button variant="link" onClick={clearFilters} className="mt-2">Ver todas las ayudas</Button>
            </div>
          ) : (
            grants?.map((grant) => (
              <GrantCard key={grant.id} grant={grant} />
            ))
          )}
        </div>
      </div>
    </SidebarLayout>
  );
}
