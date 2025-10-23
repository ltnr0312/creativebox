import { Button } from "@/components/ui/button";
import { Phone, ArrowRight } from "lucide-react";

const CTA = () => {
  const whatsappNumber = "5551997534124";
  const whatsappUrl = `https://api.whatsapp.com/send/?phone=${whatsappNumber}&text=Olá! Quero transformar meus anúncios em vendas reais com a Creative Box!&type=phone_number&app_absent=0`;

  return (
    <section className="py-24 bg-gradient-to-br from-primary/5 via-accent/5 to-secondary/5 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-primary/20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/20 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h2 className="text-4xl lg:text-5xl font-bold">
            Pronto para{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Multiplicar Suas Vendas?
            </span>
          </h2>

          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Pare de perder dinheiro com anúncios que não funcionam. Vamos criar 
            uma estratégia personalizada para o seu negócio hoje mesmo!
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-6">
            <Button 
              size="lg" 
              className="bg-accent hover:bg-accent/90 text-accent-foreground shadow-primary group text-lg px-8 py-6"
              asChild
            >
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                <Phone className="mr-2 h-5 w-5" />
                Fale Comigo no WhatsApp
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </a>
            </Button>
          </div>

          <div className="pt-8 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
            <div className="p-6 bg-background rounded-xl shadow-card">
              <div className="text-3xl font-bold text-primary mb-2">01</div>
              <div className="text-sm font-medium">Análise do seu negócio</div>
            </div>
            <div className="p-6 bg-background rounded-xl shadow-card">
              <div className="text-3xl font-bold text-accent mb-2">02</div>
              <div className="text-sm font-medium">Estratégia personalizada</div>
            </div>
            <div className="p-6 bg-background rounded-xl shadow-card">
              <div className="text-3xl font-bold text-secondary mb-2">03</div>
              <div className="text-sm font-medium">Resultados comprovados</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
