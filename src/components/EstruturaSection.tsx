import { Clock, Layers, Calendar } from "lucide-react";
import courseImg from "@/assets/course-illustration.png";

const modules = [
  {
    number: 1,
    title: "Fundamentos de Bioinformática",
    description:
      "Conceitos introdutórios e história da bioinformática aplicada à educação.",
  },
  {
    number: 2,
    title: "Bases de Dados Biológicos",
    description:
      "Exploração de bancos de dados públicos como NCBI, UniProt e PDB.",
  },
  {
    number: 3,
    title: "Análise de Sequências",
    description:
      "Alinhamento, comparação e interpretação de sequências de DNA e proteínas.",
  },
  {
    number: 4,
    title: "Ferramentas Computacionais no Ensino",
    description:
      "Uso pedagógico de ferramentas gratuitas para atividades em sala de aula.",
  },
];

const infoItems = [
  { icon: Clock, label: "Carga horária", value: "40 horas" },
  { icon: Layers, label: "Formato", value: "Oficinas e atividades práticas" },
  { icon: Calendar, label: "Cronograma", value: "A definir" },
];

const EstruturaSection = () => (
  <section className="section-spacing">
    <div className="container-page">
      <h2 className="mb-12 text-center text-3xl font-bold text-foreground">
        Estrutura do Curso
      </h2>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {modules.map((mod) => (
          <div
            key={mod.number}
            className="card-elevated rounded-xl border border-border bg-card p-6"
          >
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
              {mod.number}
            </div>
            <h3 className="mb-2 text-base font-semibold text-foreground">
              {mod.title}
            </h3>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {mod.description}
            </p>
          </div>
        ))}
      </div>

      {/* Info bar */}
      <div className="mt-10 grid gap-4 rounded-xl border border-border bg-muted/50 p-6 sm:grid-cols-3 sm:place-items-center">
        {infoItems.map((item) => (
          <div
            key={item.label}
            className="mx-auto flex items-center justify-center gap-3"
          >
            <item.icon className="h-5 w-5 text-primary" />
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                {item.label}
              </p>
              <p className="text-sm font-semibold text-foreground">
                {item.value}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12 flex justify-center">
        <img
          src={courseImg}
          alt="Professor ensinando ciência com recursos digitais"
          className="w-full max-w-md"
        />
      </div>
    </div>
  </section>
);

export default EstruturaSection;
