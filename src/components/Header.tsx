import { Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/logo.png";

const Header = () => {
  const whatsappNumber = "5551997534124";
  const whatsappUrl = `https://api.whatsapp.com/send/?phone=${whatsappNumber}&text=Olá! Gostaria de saber mais sobre os serviços da Creative Box.&type=phone_number&app_absent=0`;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-20 items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-3 group">
            <img 
              src={logo} 
              alt="Creative Box Logo" 
              className="h-12 w-12 transition-transform group-hover:scale-110"
            />
            <span className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Creative Box
            </span>
          </a>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <a 
              href="#servicos" 
              className="text-sm font-medium text-foreground hover:text-primary transition-colors"
            >
              Serviços
            </a>
            <a 
              href="#sobre" 
              className="text-sm font-medium text-foreground hover:text-primary transition-colors"
            >
              Sobre
            </a>
          </nav>

          {/* CTA Button */}
          <Button 
            className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-sm"
            asChild
          >
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
              <Phone className="mr-2 h-4 w-4" />
              <span className="hidden sm:inline">(51) 9 9753-4124</span>
              <span className="sm:hidden">Contato</span>
            </a>
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Header;
