import { Button } from "@/components/ui/button";
import { ArrowRight, Phone } from "lucide-react";
import profileImage from "@/assets/profile.webp";

const Hero = () => {
  const whatsappNumber = "5551997534124";
  const whatsappUrl = `https://api.whatsapp.com/send/?phone=${whatsappNumber}&text=Olá! Gostaria de saber mais sobre os serviços da Creative Box.&type=phone_number&app_absent=0`;

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Gradient Background */}
      <div className="absolute inset-0 gradient-hero opacity-5" />
      
      {/* Decorative Elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse delay-1000" />

      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full">
              <span className="text-sm font-medium text-primary">
                2 anos transformando investimentos em resultados
              </span>
            </div>

            <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
              Deixe os anúncios comigo e{" "}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                foque em vender mais!
              </span>
            </h1>

            <p className="text-xl text-muted-foreground max-w-2xl">
              Chega de gastar com anúncios que não trazem retorno. Eu cuido de tudo para 
              transformar seu investimento em vendas reais através de estratégias personalizadas.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg" 
                className="bg-accent hover:bg-accent/90 text-accent-foreground shadow-primary group"
                asChild
              >
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                  <Phone className="mr-2 h-5 w-5" />
                  Fale Comigo no WhatsApp
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </a>
              </Button>
              
              <Button 
                size="lg" 
                variant="outline"
                className="border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                asChild
              >
                <a href="#servicos">
                  Conhecer Serviços
                </a>
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-border">
              <div>
                <div className="text-3xl font-bold text-primary">2+</div>
                <div className="text-sm text-muted-foreground">Anos de Experiência</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary">100%</div>
                <div className="text-sm text-muted-foreground">Focado em Resultados</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary">24/7</div>
                <div className="text-sm text-muted-foreground">Suporte Dedicado</div>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="relative max-w-lg mx-auto lg:mx-0">
            <div className="relative z-10 overflow-hidden rounded-2xl shadow-card" style={{ aspectRatio: '4/3' }}>
              <img 
                src={profileImage} 
                alt="Especialista em Tráfego Pago da Creative Box"
                className="w-full h-full object-cover"
                style={{ objectPosition: 'left top' }}
                fetchPriority="high"
              />
            </div>
            {/* Decorative border */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary to-accent rounded-2xl blur-2xl opacity-20 -z-10 scale-105" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
