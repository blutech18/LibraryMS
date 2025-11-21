import { Button } from "@/components/ui/button";
import { BookOpen } from "lucide-react";

export const Header = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <nav className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <BookOpen className="h-8 w-8 text-primary" />
          <span className="text-2xl font-bold text-primary">BLUEBOOK</span>
        </div>
        
        <div className="flex items-center gap-4">
          <Button variant="ghost" className="text-foreground hover:text-primary">
            Contact
          </Button>
          <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
            Log In
          </Button>
        </div>
      </nav>
    </header>
  );
};
