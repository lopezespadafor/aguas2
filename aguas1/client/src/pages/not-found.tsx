import { Card, CardContent } from "@/components/ui/card";
import { AlertCircle } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-background p-4">
      <Card className="w-full max-w-md border-2 border-border shadow-xl">
        <CardContent className="pt-6">
          <div className="flex mb-4 gap-2">
            <AlertCircle className="h-8 w-8 text-destructive" />
            <h1 className="text-2xl font-bold text-foreground">404 Página no encontrada</h1>
          </div>
          
          <p className="mt-4 text-sm text-muted-foreground">
            Parece que te has perdido en la corriente. La página que buscas no existe o ha sido movida.
          </p>

          <div className="mt-6">
            <Link href="/">
              <Button className="w-full bg-primary hover:bg-primary/90 text-white font-semibold">
                Volver al Mapa
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
