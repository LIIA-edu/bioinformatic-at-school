import { FileText, Code, Database, BookOpen, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import materialsImg from "@/assets/materials-illustration.png";

// Easy to update — just add/remove items here
const materials = [
  {
    icon: FileText,
    title: "Apostilas do curso",
    description: "Material teórico completo com exercícios e referências.",
  },
  {
    icon: Code,
    title: "Tutoriais de bioinformática",
    description: "Guias passo a passo para uso de ferramentas computacionais.",
  },
  {
    icon: Database,
    title: "Bases de dados utilizadas",
    description: "Links e instruções para acesso às bases de dados biológicos.",
  },
  {
    icon: BookOpen,
    title: "Atividades didáticas",
    description: "Atividades prontas para aplicação em sala de aula.",
  },
];

const MateriaisSection = () => (
  <section id="materiais" className="section-spacing">
    <div className="container-page">
      <h2 className="mb-12 text-center text-3xl font-bold text-foreground">
        Materiais do Curso
      </h2>

      <div className="grid gap-6 sm:grid-cols-2">
        {materials.map((mat) => (
          <div
            key={mat.title}
            className="card-elevated flex flex-col rounded-xl border border-border bg-card p-6"
          >
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-secondary/10">
              <mat.icon className="h-6 w-6 text-secondary" />
            </div>
            <h3 className="mb-1 text-base font-semibold text-foreground">
              {mat.title}
            </h3>
            <p className="mb-4 flex-1 text-sm leading-relaxed text-muted-foreground">
              {mat.description}
            </p>
            <Button variant="outline" size="sm" className="self-start gap-2">
              <Download className="h-4 w-4" />
              Download
            </Button>
          </div>
        ))}
      </div>

      <div className="mt-12 flex justify-center">
        <img
          src={materialsImg}
          alt="Educação digital e aprendizagem online"
          className="w-full max-w-sm"
        />
      </div>
    </div>
  </section>
);

export default MateriaisSection;
