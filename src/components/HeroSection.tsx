import { Button } from "@/components/ui/button";
import heroImg from "@/assets/hero-illustration.png";

const HeroSection = () => (
  <section className="gradient-hero section-spacing">
    <div className="container-page grid items-center gap-12 lg:grid-cols-2">
      <div className="space-y-6">
        <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-foreground sm:text-4xl lg:text-5xl">
          Formação em Bioinformática para Professores do Ensino Médio
        </h1>
        <p className="text-lg font-medium text-muted-foreground">
          Capacitação gratuita para professores e licenciandos de Natal/RN e
          região metropolitana que desejam integrar biologia, dados e tecnologia
          no ensino.
        </p>
        <p className="text-base text-muted-foreground">
          Uma iniciativa de extensão universitária que aproxima a bioinformática
          da escola por meio do uso pedagógico de ferramentas computacionais
          gratuitas e bases de dados biológicos abertas.
        </p>
        <div className="flex flex-wrap gap-4 pt-2">
          <Button size="lg" asChild>
            <a href="#inscricoes">Inscreva-se</a>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <a href="#sobre">Saiba mais</a>
          </Button>
        </div>
      </div>
      <div className="flex justify-center">
        <img
          src={heroImg}
          alt="Cientistas analisando dados biológicos em computadores"
          className="w-full max-w-lg"
        />
      </div>
    </div>
  </section>
);

export default HeroSection;
