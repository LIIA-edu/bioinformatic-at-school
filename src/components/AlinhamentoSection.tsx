import { Badge } from "@/components/ui/badge";

const badges = [
  { label: "BNCC", color: "bg-primary text-primary-foreground" },
  { label: "BNCC Computação", color: "bg-secondary text-secondary-foreground" },
  { label: "ODS 4 — Educação de Qualidade", color: "bg-primary/10 text-primary" },
];

const AlinhamentoSection = () => (
  <section className="section-spacing bg-card">
    <div className="container-page text-center">
      <h2 className="mb-8 text-3xl font-bold text-foreground">
        Alinhamento Educacional
      </h2>
      <div className="mb-8 flex flex-wrap items-center justify-center gap-4">
        {badges.map((b) => (
          <Badge
            key={b.label}
            className={`${b.color} px-5 py-2 text-sm font-medium`}
          >
            {b.label}
          </Badge>
        ))}
      </div>
      <p className="mx-auto max-w-2xl text-base leading-relaxed text-muted-foreground">
        A formação está alinhada às competências da Base Nacional Comum
        Curricular (BNCC), ao suplemento de Computação da BNCC e aos Objetivos
        de Desenvolvimento Sustentável da ONU, em especial o ODS 4 — Educação de
        Qualidade —, contribuindo para uma educação inclusiva, equitativa e de
        qualidade.
      </p>
    </div>
  </section>
);

export default AlinhamentoSection;
