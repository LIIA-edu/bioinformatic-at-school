const Footer = () => (
  <footer className="bg-foreground py-12 text-background">
    <div className="container-page">
      <div className="grid gap-8 sm:grid-cols-3">
        <div>
          <h3 className="mb-2 text-lg font-bold">
            Formação em Bioinformática
          </h3>
          <p className="text-sm text-background/70">
            Projeto de extensão universitária voltado à capacitação de
            professores do ensino médio.
          </p>
        </div>
        <div>
          <h4 className="mb-2 text-sm font-semibold uppercase tracking-wider text-background/50">
            Vinculação Institucional
          </h4>
          <p className="text-sm text-background/70">
            Universidade Federal do Rio Grande do Norte — UFRN
          </p>
        </div>
        <div>
          <h4 className="mb-2 text-sm font-semibold uppercase tracking-wider text-background/50">
            Contato
          </h4>
          <p className="text-sm text-background/70">
            bioinformatica.extensao@ufrn.br
          </p>
        </div>
      </div>
      <div className="mt-10 border-t border-background/10 pt-6 text-center text-xs text-background/40">
        © {new Date().getFullYear()} Formação em Bioinformática para Professores
        do Ensino Médio. Todos os direitos reservados.
      </div>
    </div>
  </footer>
);

export default Footer;
