import { Dna, Monitor, Share2, BarChart3, BookOpen } from "lucide-react";

const objectives = [
  {
    icon: Dna,
    title: "Introduzir bioinformática no ensino médio",
    description:
      "Levar conceitos de bioinformática para a sala de aula de forma acessível e contextualizada.",
  },
  {
    icon: Monitor,
    title: "Capacitar professores para uso de ferramentas computacionais",
    description:
      "Formar educadores no uso de softwares e bancos de dados gratuitos aplicáveis ao ensino.",
  },
  {
    icon: Share2,
    title: "Promover integração entre biologia e computação",
    description:
      "Conectar disciplinas STEM por meio de atividades interdisciplinares práticas.",
  },
  {
    icon: BarChart3,
    title: "Estimular aprendizagem baseada em dados científicos",
    description:
      "Desenvolver competências analíticas usando dados reais de pesquisas biológicas.",
  },
  {
    icon: BookOpen,
    title: "Produzir materiais educacionais abertos",
    description:
      "Criar e compartilhar recursos didáticos de acesso livre para toda a comunidade educacional.",
  },
];

const ObjetivosSection = () => (
  <section className="section-spacing">
    <div className="container-page">
      <h2 className="mb-12 text-center text-3xl font-bold text-foreground">
        Objetivos
      </h2>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {objectives.map((obj) => (
          <div
            key={obj.title}
            className="card-elevated rounded-xl border border-border bg-card p-6"
          >
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
              <obj.icon className="h-6 w-6 text-primary" />
            </div>
            <h3 className="mb-2 text-base font-semibold text-foreground">
              {obj.title}
            </h3>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {obj.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default ObjetivosSection;
