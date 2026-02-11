import { SidebarLayout } from "@/components/SidebarLayout";
import { WaterMap } from "@/components/WaterMap";
import { useReservoirs } from "@/hooks/use-reservoirs";
import { useRivers } from "@/hooks/use-rivers";
import { Card } from "@/components/ui/card";
import { ScrollText, ShieldCheck, Anchor } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Guides() {
  const { data: reservoirs } = useReservoirs();
  const { data: rivers } = useRivers();

  const guides = [
    {
      title: "Licencias de Navegación",
      desc: "Requisitos para navegar en las confederaciones hidrográficas.",
      icon: Anchor,
      color: "text-blue-600",
      bg: "bg-blue-50"
    },
    {
      title: "Permisos de Pesca",
      desc: "Cómo tramitar tu licencia de pesca fluvial por comunidad autónoma.",
      icon: ScrollText,
      color: "text-emerald-600",
      bg: "bg-emerald-50"
    },
    {
      title: "Seguridad en el Baño",
      desc: "Recomendaciones y zonas autorizadas para el baño seguro.",
      icon: ShieldCheck,
      color: "text-amber-600",
      bg: "bg-amber-50"
    }
  ];

  return (
    <SidebarLayout
      rightPanel={<WaterMap reservoirs={reservoirs || []} rivers={rivers || []} />}
    >
      <div className="space-y-6">
        <div className="mb-6">
          <h2 className="text-3xl font-display font-bold text-primary mb-2">Guías y Permisos</h2>
          <p className="text-muted-foreground">Documentación esencial para disfrutar de nuestros recursos hídricos con seguridad y legalidad.</p>
        </div>

        <div className="grid gap-4">
          {guides.map((guide, idx) => (
             <div key={idx} className="flex gap-4 p-5 rounded-2xl border border-border bg-card hover:shadow-lg transition-all duration-300 group cursor-pointer">
               <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${guide.bg} ${guide.color}`}>
                 <guide.icon className="w-6 h-6" />
               </div>
               <div>
                 <h3 className="font-bold text-lg text-foreground group-hover:text-primary transition-colors">
                   {guide.title}
                 </h3>
                 <p className="text-sm text-muted-foreground mt-1 leading-relaxed">
                   {guide.desc}
                 </p>
               </div>
             </div>
          ))}
        </div>

        <div className="mt-8 p-6 bg-muted/30 rounded-2xl border border-border">
          <h3 className="font-bold text-lg mb-4">¿Necesitas tramitar una declaración responsable?</h3>
          <p className="text-sm text-muted-foreground mb-4">
            Para la navegación en la mayoría de embalses es necesario presentar una declaración responsable ante la Confederación Hidrográfica correspondiente.
          </p>
          <Button className="w-full bg-primary hover:bg-primary/90 text-white font-semibold shadow-lg shadow-primary/20">
            Ver Modelos Oficiales
          </Button>
        </div>
      </div>
    </SidebarLayout>
  );
}
