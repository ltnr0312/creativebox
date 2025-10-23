import { Phone, Mail } from "lucide-react";
import logo from "@/assets/logo.png";

const Footer = () => {
  const whatsappNumber = "5551997534124";
  const whatsappUrl = `https://api.whatsapp.com/send/?phone=${whatsappNumber}&text=Olá!&type=phone_number&app_absent=0`;

  return (
    <footer className="bg-secondary text-secondary-foreground py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Logo & Description */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img src={logo} alt="Creative Box Logo" className="h-10 w-10" />
              <span className="text-xl font-bold">Creative Box</span>
            </div>
            <p className="text-sm text-secondary-foreground/80">
              Transformando anúncios em vendas reais com estratégias personalizadas 
              para pequenas e médias empresas.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Links Rápidos</h3>
            <nav className="flex flex-col space-y-2">
              <a 
                href="#" 
                className="text-sm text-secondary-foreground/80 hover:text-secondary-foreground transition-colors"
              >
                Início
              </a>
              <a 
                href="#servicos" 
                className="text-sm text-secondary-foreground/80 hover:text-secondary-foreground transition-colors"
              >
                Serviços
              </a>
              <a 
                href="#sobre" 
                className="text-sm text-secondary-foreground/80 hover:text-secondary-foreground transition-colors"
              >
                Sobre
              </a>
            </nav>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Contato</h3>
            <div className="space-y-3">
              <a 
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-secondary-foreground/80 hover:text-secondary-foreground transition-colors"
              >
                <Phone className="h-4 w-4" />
                (51) 9 9753-4124
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-secondary-foreground/20 pt-8 text-center">
          <p className="text-sm text-secondary-foreground/60">
            © {new Date().getFullYear()} Creative Box. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
