const partners = ["UFRN", "IFRN", "IFPB"];

const ParceirosSection = () => (
  <section className="section-spacing bg-card">
    <div className="container-page text-center">
      <h2 className="mb-8 text-3xl font-bold text-foreground">
        Instituições Parceiras
      </h2>
      <div className="mb-8 flex flex-wrap items-center justify-center gap-10">
        {partners.map((name) => (
          <div
            key={name}
            className="flex h-24 w-40 items-center justify-center rounded-xl border border-border bg-muted/50"
          >
            <span className="text-xl font-bold text-muted-foreground">
              {name}
            </span>
          </div>
        ))}
      </div>
      <p className="mx-auto max-w-xl text-base leading-relaxed text-muted-foreground">
        Colaboração regional entre instituições de ensino superior para a
        formação continuada de professores em bioinformática e tecnologias
        educacionais.
      </p>
    </div>
  </section>
);

export default ParceirosSection;
