import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, Users, CheckCircle } from "lucide-react";

const InscricoesSection = () => (
  <section id="inscricoes" className="section-spacing bg-card">
    <div className="container-page">
      <h2 className="mb-6 text-center text-3xl font-bold text-foreground">
        Inscreva-se no Curso
      </h2>

      <p className="mx-auto mb-12 max-w-3xl text-center text-lg text-muted-foreground">
        Professores do ensino médio e estudantes de licenciatura interessados em
        integrar biologia e computação em suas práticas pedagógicas podem se
        inscrever para participar da formação.
      </p>

      <div className="mb-12 flex flex-col items-center gap-4">
        <Button size="lg" className="h-14 px-12 text-lg" asChild>
          <a
            href="https://forms.google.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            Realizar inscrição
          </a>
        </Button>
        <p className="text-sm text-muted-foreground">
          As inscrições são realizadas por meio de formulário online.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <Card>
          <CardContent className="flex flex-col items-center gap-3 pt-6">
            <Users className="h-10 w-10 text-primary" />
            <h3 className="text-center font-semibold">Número de vagas</h3>
            <p className="text-center text-sm text-muted-foreground">
              30 vagas disponíveis
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex flex-col items-center gap-3 pt-6">
            <Calendar className="h-10 w-10 text-primary" />
            <h3 className="text-center font-semibold">Período de inscrição</h3>
            <p className="text-center text-sm text-muted-foreground">
              15 de março a 15 de abril
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex flex-col items-center gap-3 pt-6">
            <CheckCircle className="h-10 w-10 text-primary" />
            <h3 className="text-center font-semibold">
              Divulgação dos selecionados
            </h3>
            <p className="text-center text-sm text-muted-foreground">
              20 de abril de 2026
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  </section>
);

export default InscricoesSection;
