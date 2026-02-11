import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { Map, BookOpen, Banknote, AlertTriangle } from "lucide-react";

export function Navigation() {
  const [location] = useLocation();

  const navItems = [
    { href: "/", label: "Mapa", icon: Map },
    { href: "/guias", label: "Guías", icon: BookOpen },
    { href: "/ayudas", label: "Ayudas", icon: Banknote },
    { href: "/alertas", label: "Alertas", icon: AlertTriangle },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-border md:static md:border-none md:bg-transparent md:mb-8">
      <ul className="flex justify-around md:justify-start md:space-x-2 p-2 md:p-0">
        {navItems.map((item) => {
          const isActive = location === item.href;
          return (
            <li key={item.href} className="flex-1 md:flex-none">
              <Link href={item.href}>
                <div
                  className={cn(
                    "flex flex-col md:flex-row items-center justify-center md:justify-start px-4 py-2 rounded-xl transition-all duration-200 cursor-pointer",
                    isActive
                      ? "bg-primary/10 text-primary font-semibold"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  )}
                >
                  <item.icon className={cn("w-5 h-5 md:mr-2", isActive && "text-primary")} />
                  <span className="text-xs md:text-sm mt-1 md:mt-0">{item.label}</span>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
