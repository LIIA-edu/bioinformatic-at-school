import ifpbLogo from "@/assets/LOGO-IFPB.png";
import ifrnLogo from "@/assets/LOGO-IFRN.png";
import ufrnLogo from "@/assets/LOGO-UFRN.png";

const partners = [
  {
    id: "ifrn",
    logo: ifrnLogo,
    alt: "Logotipo do Instituto Federal do Rio Grande do Norte",
  },
  {
    id: "ufrn",
    logo: ufrnLogo,
    alt: "Logotipo da Universidade Federal do Rio Grande do Norte",
  },
  {
    id: "ifpb",
    logo: ifpbLogo,
    alt: "Logotipo do Instituto Federal da Paraíba",
  },
];

const ParceirosSection = () => (
  <section className="section-spacing bg-card">
    <div className="container-page text-center">
      <h2 className="mb-8 text-3xl font-bold text-foreground">
        Instituições Parceiras
      </h2>
      <div className="mb-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {partners.map((partner) => (
          <article
            key={partner.id}
            className="card-elevated rounded-2xl border border-border/80 bg-white p-5"
          >
            <div className="flex h-24 items-center justify-center rounded-xl from-slate-50 to-white p-3">
              <img
                src={partner.logo}
                alt={partner.alt}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-contain"
              />
            </div>
          </article>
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
