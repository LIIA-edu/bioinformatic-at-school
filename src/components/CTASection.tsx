import { Button } from "@/components/ui/button";

const CTASection = () => (
  <section className="section-spacing gradient-cta">
    <div className="container-page text-center">
      <h2 className="mb-6 text-3xl font-bold text-foreground sm:text-4xl">
        Participe da Formação
      </h2>
      <p className="mx-auto mb-8 max-w-lg text-base text-muted-foreground">
        Inscreva-se gratuitamente e faça parte desta iniciativa que conecta
        bioinformática, tecnologia e educação.
      </p>
      <Button size="lg" asChild>
        <a href="#inscricoes">Realizar inscrição</a>
      </Button>
    </div>
  </section>
);

export default CTASection;
