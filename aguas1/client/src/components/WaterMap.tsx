import { MapContainer, TileLayer, Marker, Popup, ZoomControl } from "react-leaflet";
import L from "leaflet";
import { Reservoir, River } from "@shared/schema";
import { Droplets, Anchor, Fish, Ship, TrendingUp, TrendingDown, Minus } from "lucide-react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

// Fix for default Leaflet icons
import icon from "leaflet/dist/images/marker-icon.png";
import iconShadow from "leaflet/dist/images/marker-shadow.png";

let DefaultIcon = L.icon({
  iconUrl: icon,
  shadowUrl: iconShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

L.Marker.prototype.options.icon = DefaultIcon;

// Custom icons could be added here using L.divIcon

interface WaterMapProps {
  reservoirs: Reservoir[];
  rivers: River[];
}

export function WaterMap({ reservoirs, rivers }: WaterMapProps) {
  const spainCenter: [number, number] = [40.416775, -3.703790];

  return (
    <MapContainer
      center={spainCenter}
      zoom={6}
      zoomControl={false}
      className="w-full h-full min-h-[500px] z-0"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
      />
      
      <ZoomControl position="bottomright" />

      {reservoirs.map((reservoir) => (
        <Marker
          key={`res-${reservoir.id}`}
          position={[Number(reservoir.latitude), Number(reservoir.longitude)]}
        >
          <Popup className="custom-popup" closeButton={false}>
            <div className="flex flex-col">
              <div className="bg-primary/5 p-4 border-b border-border/50">
                <h3 className="font-display font-bold text-lg text-primary leading-tight">
                  {reservoir.name}
                </h3>
                <p className="text-xs text-muted-foreground mt-1 uppercase tracking-wider font-semibold">
                  {reservoir.basin}
                </p>
              </div>
              
              <div className="p-4 space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-sm text-muted-foreground block">Nivel Actual</span>
                    <div className="flex items-baseline gap-1">
                      <span className="text-2xl font-bold font-mono text-foreground">
                        {Number(reservoir.currentLevelPercent)}%
                      </span>
                    </div>
                  </div>
                  
                  <div className={cn(
                    "w-12 h-12 rounded-full flex items-center justify-center",
                    reservoir.trend === 'rising' ? "bg-green-100 text-green-700" :
                    reservoir.trend === 'falling' ? "bg-red-100 text-red-700" :
                    "bg-gray-100 text-gray-700"
                  )}>
                    {reservoir.trend === 'rising' && <TrendingUp size={24} />}
                    {reservoir.trend === 'falling' && <TrendingDown size={24} />}
                    {reservoir.trend === 'stable' && <Minus size={24} />}
                  </div>
                </div>

                <div className="space-y-2">
                  <span className="text-xs font-semibold text-muted-foreground uppercase">Usos Permitidos</span>
                  <div className="flex gap-2 flex-wrap">
                    {reservoir.allowedUses.includes('bathing') && (
                      <Badge variant="secondary" className="bg-blue-100 text-blue-700 hover:bg-blue-200">
                        <Droplets className="w-3 h-3 mr-1" /> Baño
                      </Badge>
                    )}
                    {reservoir.allowedUses.includes('fishing') && (
                      <Badge variant="secondary" className="bg-emerald-100 text-emerald-700 hover:bg-emerald-200">
                        <Fish className="w-3 h-3 mr-1" /> Pesca
                      </Badge>
                    )}
                    {reservoir.allowedUses.includes('navigation') && (
                      <Badge variant="secondary" className="bg-indigo-100 text-indigo-700 hover:bg-indigo-200">
                        <Ship className="w-3 h-3 mr-1" /> Navegación
                      </Badge>
                    )}
                  </div>
                </div>

                <div className="pt-2 text-xs text-muted-foreground border-t border-border/50">
                  Ubicación: {reservoir.location}
                </div>
              </div>
            </div>
          </Popup>
        </Marker>
      ))}

      {rivers.map((river) => (
        <Marker
          key={`riv-${river.id}`}
          position={[Number(river.latitude), Number(river.longitude)]}
          icon={L.divIcon({
            className: "bg-transparent",
            html: `<div class="w-4 h-4 rounded-full bg-secondary border-2 border-white shadow-md"></div>`
          })}
        >
          <Popup className="custom-popup" closeButton={false}>
             <div className="flex flex-col">
              <div className="bg-secondary/5 p-4 border-b border-border/50">
                <h3 className="font-display font-bold text-lg text-secondary leading-tight">
                  {river.name}
                </h3>
                <p className="text-xs text-muted-foreground mt-1 font-medium">
                  Tramo: {river.sectionName}
                </p>
              </div>
              
              <div className="p-4 space-y-3">
                 <div className="grid grid-cols-2 gap-2 text-sm">
                   <div className="bg-muted/50 p-2 rounded-lg">
                     <span className="block text-xs text-muted-foreground">Caudal</span>
                     <span className="font-mono font-semibold">{river.flowRate} m³/s</span>
                   </div>
                   <div className="bg-muted/50 p-2 rounded-lg">
                     <span className="block text-xs text-muted-foreground">Calidad</span>
                     <span className={cn(
                       "font-semibold capitalize",
                       river.waterQuality === 'good' ? "text-green-600" :
                       river.waterQuality === 'fair' ? "text-yellow-600" : "text-red-600"
                     )}>{river.waterQuality === 'good' ? 'Buena' : river.waterQuality === 'fair' ? 'Regular' : 'Mala'}</span>
                   </div>
                 </div>

                 <div className="pt-2">
                   <span className="text-xs font-semibold text-muted-foreground uppercase block mb-2">Usos</span>
                   <div className="flex gap-2 flex-wrap">
                      {river.allowedUses.map(use => (
                        <Badge key={use} variant="outline" className="text-xs capitalize">
                          {use === 'fishing' ? 'Pesca' : use === 'bathing' ? 'Baño' : use}
                        </Badge>
                      ))}
                   </div>
                 </div>
              </div>
             </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
