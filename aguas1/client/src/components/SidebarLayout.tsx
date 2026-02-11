import { ReactNode } from "react";
import { Navigation } from "./Navigation";
import { Badge } from "@/components/ui/badge";

interface SidebarLayoutProps {
  children: ReactNode;
  rightPanel: ReactNode;
}

export function SidebarLayout({ children, rightPanel }: SidebarLayoutProps) {
  return (
    <div className="flex flex-col md:flex-row h-screen bg-background overflow-hidden">
      {/* Left Panel - Content */}
      <div className="w-full md:w-[450px] lg:w-[500px] flex flex-col border-r border-border bg-white z-20 shadow-xl shadow-black/5 relative">
        <header className="p-6 md:p-8 pb-4">
          <div className="flex items-center gap-2 mb-2">
             <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white font-bold font-display text-xl">
               A
             </div>
             <h1 className="text-2xl font-display font-extrabold text-foreground tracking-tight">
               Aguatlas
             </h1>
             <Badge variant="outline" className="ml-auto text-[10px] font-mono text-muted-foreground">BETA</Badge>
          </div>
          <p className="text-muted-foreground text-sm font-medium">
            Tu atlas práctico de ríos y embalses en España.
          </p>
        </header>

        <div className="flex-1 overflow-y-auto px-6 md:px-8 pb-24 md:pb-8">
          <Navigation />
          <div className="mt-6 md:mt-0 animate-fade-in">
            {children}
          </div>
        </div>
        
        <footer className="hidden md:block p-6 border-t border-border bg-muted/20 text-[10px] text-muted-foreground text-center">
          Datos oficiales procedentes de MITECO y SAIH. Actualizado diariamente.
        </footer>
      </div>

      {/* Right Panel - Map */}
      <div className="flex-1 relative bg-slate-100 hidden md:block h-full">
        {rightPanel}
      </div>

      {/* Mobile Map Toggle / Overlay would go here if we implemented a dedicated mobile view switcher */}
    </div>
  );
}
