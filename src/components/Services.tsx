import { Target, TrendingUp, Users, Zap, LineChart, Shield } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const services = [
  {
    icon: Target,
    title: "Estratégia Sob Medida",
    description: "Cada negócio é único. Criamos campanhas personalizadas para atrair os clientes certos e maximizar seu retorno.",
  },
  {
    icon: TrendingUp,
    title: "Otimização Contínua",
    description: "Monitoramento constante e ajustes estratégicos para garantir que cada real investido traga o melhor resultado possível.",
  },
  {
    icon: Users,
    title: "Público-Alvo Certeiro",
    description: "Identificamos e alcançamos exatamente quem tem interesse no seu produto ou serviço, sem desperdício de orçamento.",
  },
  {
    icon: Zap,
    title: "Resultados Rápidos",
    description: "Anúncios otimizados desde o primeiro dia, com ajustes ágeis baseados em dados reais para acelerar suas vendas.",
  },
  {
    icon: LineChart,
    title: "Relatórios Transparentes",
    description: "Acompanhe tudo em tempo real com relatórios claros sobre o desempenho das suas campanhas e investimento.",
  },
  {
    icon: Shield,
    title: "Suporte Dedicado",
    description: "Estou sempre disponível para tirar dúvidas, fazer ajustes e garantir que você tenha o suporte que precisa.",
  },
];

const Services = () => {
  return (
    <section id="servicos" className="py-24 bg-muted/50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">
            Como Posso{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Ajudar Você
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Transformo anúncios em vendas com estratégias personalizadas para 
            pequenas e médias empresas
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card 
                key={index} 
                className="border-2 hover:border-primary transition-all duration-300 hover:shadow-card group"
              >
                <CardHeader>
                  <div className="mb-4 inline-flex p-3 rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <Icon className="h-6 w-6" />
                  </div>
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    {service.description}
                  </CardDescription>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Plataformas */}
        <div className="mt-20 text-center">
          <p className="text-sm font-medium text-muted-foreground mb-8">
            Trabalho com as principais plataformas do mercado
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8">
            <div className="px-6 py-3 bg-background rounded-lg shadow-sm border border-border">
              <span className="font-semibold text-lg">Google Ads</span>
            </div>
            <div className="px-6 py-3 bg-background rounded-lg shadow-sm border border-border">
              <span className="font-semibold text-lg">Facebook Ads</span>
            </div>
            <div className="px-6 py-3 bg-background rounded-lg shadow-sm border border-border">
              <span className="font-semibold text-lg">Instagram Ads</span>
            </div>
            <div className="px-6 py-3 bg-background rounded-lg shadow-sm border border-border">
              <span className="font-semibold text-lg">TikTok Ads</span>
            </div>
            <div className="px-6 py-3 bg-background rounded-lg shadow-sm border border-border">
              <span className="font-semibold text-lg">LinkedIn Ads</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
