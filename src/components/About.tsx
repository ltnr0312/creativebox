import { CheckCircle2, Sparkles } from "lucide-react";

const About = () => {
  return (
    <section id="sobre" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          {/* Content */}
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent/10 rounded-full">
              <Sparkles className="h-4 w-4 text-accent" />
              <span className="text-sm font-medium text-accent">Sobre mim</span>
            </div>

            <h2 className="text-4xl lg:text-5xl font-bold">
              Experiência e{" "}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Dedicação
              </span>
            </h2>

            <p className="text-lg text-muted-foreground leading-relaxed">
              Com 2 anos de experiência no mercado de tráfego pago, tenho me dedicado 
              constantemente ao aprendizado através de mentorias semanais com os melhores 
              profissionais da área.
            </p>

            <p className="text-lg text-muted-foreground leading-relaxed">
              Mesmo sendo novo no mercado, meu compromisso é entregar resultados reais 
              para cada cliente. Trabalho com transparência total, acompanhamento próximo 
              e estratégias comprovadas que realmente funcionam.
            </p>

            <div className="space-y-4 pt-4">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold mb-1">Mentorias Semanais</h3>
                  <p className="text-muted-foreground">
                    Aprendizado constante com profissionais referência no mercado
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold mb-1">Atendimento Personalizado</h3>
                  <p className="text-muted-foreground">
                    Foco total no seu negócio, sem carteira de clientes excessiva
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold mb-1">Estratégias Atualizadas</h3>
                  <p className="text-muted-foreground">
                    Sempre aplicando as técnicas mais recentes e eficazes do mercado
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Stats Card */}
          <div className="relative">
            <div className="relative z-10 bg-gradient-to-br from-primary/5 to-accent/5 rounded-2xl p-8 border-2 border-primary/20">
              <div className="space-y-8">
                <div className="text-center p-6 bg-background rounded-xl shadow-card">
                  <div className="text-5xl font-bold text-primary mb-2">2+</div>
                  <div className="text-sm font-medium text-muted-foreground">
                    Anos de Experiência em Tráfego Pago
                  </div>
                </div>

                <div className="text-center p-6 bg-background rounded-xl shadow-card">
                  <div className="text-5xl font-bold text-accent mb-2">∞</div>
                  <div className="text-sm font-medium text-muted-foreground">
                    Horas de Estudo e Desenvolvimento
                  </div>
                </div>

                <div className="text-center p-6 bg-background rounded-xl shadow-card">
                  <div className="text-5xl font-bold text-secondary mb-2">5+</div>
                  <div className="text-sm font-medium text-muted-foreground">
                    Plataformas de Anúncios Dominadas
                  </div>
                </div>
              </div>
            </div>
            
            {/* Decorative background */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary to-accent rounded-2xl blur-3xl opacity-10 -z-10 scale-95" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
