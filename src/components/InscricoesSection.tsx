import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

// Easy to update — just add/remove rows here
const participants = [
  { nome: "Maria Silva", instituicao: "UFRN", status: "Confirmado" },
  { nome: "João Oliveira", instituicao: "IFRN", status: "Pendente" },
  { nome: "Ana Souza", instituicao: "IFPB", status: "Confirmado" },
  { nome: "Carlos Lima", instituicao: "UFRN", status: "Em análise" },
];

const statusColor: Record<string, string> = {
  Confirmado: "bg-secondary text-secondary-foreground",
  Pendente: "bg-muted text-muted-foreground",
  "Em análise": "bg-primary/10 text-primary",
};

const InscricoesSection = () => (
  <section id="inscricoes" className="section-spacing bg-card">
    <div className="container-page">
      <h2 className="mb-12 text-center text-3xl font-bold text-foreground">
        Inscrições Aceitas
      </h2>

      <div className="overflow-x-auto rounded-xl border border-border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="font-semibold">Nome</TableHead>
              <TableHead className="font-semibold">Instituição</TableHead>
              <TableHead className="font-semibold">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {participants.map((p, i) => (
              <TableRow key={i}>
                <TableCell className="font-medium">{p.nome}</TableCell>
                <TableCell>{p.instituicao}</TableCell>
                <TableCell>
                  <Badge className={statusColor[p.status] ?? ""}>
                    {p.status}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <p className="mt-6 text-center text-sm text-muted-foreground">
        A lista de participantes selecionados será divulgada após a avaliação das
        inscrições.
      </p>
    </div>
  </section>
);

export default InscricoesSection;
