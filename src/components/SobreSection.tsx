import aboutImg from "@/assets/about-illustration.png";

const highlights = [
  "Pensamento científico",
  "Aprendizagem por investigação",
  "Letramento digital",
];

const SobreSection = () => (
  <section id="sobre" className="section-spacing bg-card">
    <div className="container-page">
      <h2 className="mb-12 text-center text-3xl font-bold text-foreground">
        Sobre o Curso
      </h2>
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <div className="space-y-5">
          <p className="text-base leading-relaxed text-muted-foreground">
            Bioinformática é um eixo central da biologia moderna, sendo
            amplamente utilizada em áreas como saúde, biotecnologia, meio
            ambiente e sustentabilidade.
          </p>
          <p className="text-base leading-relaxed text-muted-foreground">
            Este projeto busca aproximar a ciência contemporânea da escola por
            meio de uma formação introdutória em bioinformática voltada ao uso
            pedagógico de ferramentas computacionais gratuitas e bases de dados
            biológicos abertas.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            {highlights.map((h) => (
              <span
                key={h}
                className="rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary"
              >
                {h}
              </span>
            ))}
          </div>
        </div>
        <div className="flex justify-center">
          <img
            src={aboutImg}
            alt="Pesquisador analisando dados em laboratório"
            className="w-full max-w-sm"
          />
        </div>
      </div>
    </div>
  </section>
);

export default SobreSection;
