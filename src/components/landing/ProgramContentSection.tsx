import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BookOpen, Download, Video } from "lucide-react";

const programContent = [
    {
        icon: <BookOpen className="h-8 w-8 text-primary" />,
        title: "Protocolos Base",
        description: "O guia completo com a metodologia passo a passo para tonificar seu corpo.",
        badge: "Essencial"
    },
    {
        icon: <Video className="h-8 w-8 text-primary" />,
        title: "Vídeos de Orientação",
        description: "Demonstrações detalhadas de cada exercício e técnica de massagem para você fazer corretamente.",
        badge: "Bônus"
    },
    {
        icon: <Download className="h-8 w-8 text-primary" />,
        title: "PDFs Informativos",
        description: "Materiais de apoio com listas de compras, receitas e dicas extras para acelerar seus resultados.",
        badge: "Bônus"
    }
];

export function ProgramContentSection() {
    return (
        <section id="content" className="w-full py-12 md:py-24 lg:py-32">
            <div className="container mx-auto px-4 md:px-6">
                <div className="mx-auto grid max-w-5xl items-center gap-6 lg:grid-cols-2 lg:gap-12">
                    <div className="flex flex-col justify-center space-y-4">
                        <div className="space-y-2">
                            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl font-headline">O Que Você Vai Receber</h2>
                            <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed">
                                Ao entrar para o RejuvaShape, você ganha acesso imediato a um conjunto completo de ferramentas para sua transformação.
                            </p>
                        </div>
                    </div>
                    <div className="grid gap-6">
                        {programContent.map((item, index) => (
                             <Card key={index} className="transition-all hover:shadow-md hover:-translate-y-1">
                                <CardHeader className="flex flex-row items-start justify-between">
                                    <div className="flex items-start gap-4">
                                        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                                            {item.icon}
                                        </div>
                                        <div>
                                            <CardTitle>{item.title}</CardTitle>
                                            <CardDescription className="mt-1">{item.description}</CardDescription>
                                        </div>
                                    </div>
                                    {item.badge && <Badge variant="default" className="bg-accent text-accent-foreground">{item.badge}</Badge>}
                                </CardHeader>
                            </Card>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
