import aboutImg from "@/assets/about-illustration.png";
import { BookOpenCheck, FlaskConical, Lightbulb } from "lucide-react";

const highlights = [
  {
    icon: Lightbulb,
    title: "Pensamento científico",
  },
  {
    icon: FlaskConical,
    title: "Aprendizagem por investigação",
  },
  {
    icon: BookOpenCheck,
    title: "Letramento digital",
  },
];

const SobreSection = () => (
  <section id="sobre" className="section-spacing bg-card">
    <div className="container-page">
      <h2 className="mb-12 text-center text-3xl font-bold text-foreground">
        Sobre o Curso
      </h2>
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <div className="order-2 flex justify-center lg:order-1">
          <img
            src={aboutImg}
            alt="Pesquisador analisando dados biológicos em ambiente educacional"
            className="w-full max-w-sm"
          />
        </div>
        <div className="order-1 space-y-5 lg:order-2 lg:max-w-xl">
          <p className="text-base leading-relaxed text-muted-foreground">
            <strong className="font-semibold text-foreground">
              Bioinformática
            </strong>{" "}
            é um eixo central da biologia moderna, com aplicações em saúde,
            biotecnologia, meio ambiente e sustentabilidade.
          </p>
          <p className="text-base leading-relaxed text-muted-foreground">
            Este projeto aproxima a ciência contemporânea da escola por meio de
            uma formação introdutória em bioinformática, com foco no uso
            pedagógico de{" "}
            <strong className="font-semibold text-foreground">
              ferramentas computacionais gratuitas
            </strong>{" "}
            e bases de dados biológicos abertas.
          </p>
          <div className="pt-3">
            <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-primary/80">
              Pilares da formação
            </p>
            <ul className="flex max-w-full flex-wrap gap-3 md:gap-4">
              {highlights.map((item) => (
                <li
                  key={item.title}
                  className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-semibold text-primary"
                >
                  <item.icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="whitespace-nowrap">{item.title}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default SobreSection;
