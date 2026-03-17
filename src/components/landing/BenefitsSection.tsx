import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2, HeartPulse, Sparkles, Trophy } from "lucide-react";

const benefits = [
    {
        icon: <Trophy className="h-8 w-8 text-primary" />,
        title: "Resultados Visíveis",
        description: "Reduza a flacidez e veja sua pele ficar mais firme em poucas semanas."
    },
    {
        icon: <HeartPulse className="h-8 w-8 text-primary" />,
        title: "Mais Saúde e Bem-estar",
        description: "Melhore sua circulação, metabolismo e sinta-se com mais energia no dia a dia."
    },
    {
        icon: <Sparkles className="h-8 w-8 text-primary" />,
        title: "Autoestima Renovada",
        description: "Sinta-se mais confiante e feliz com o seu corpo em qualquer roupa."
    },
    {
        icon: <CheckCircle2 className="h-8 w-8 text-primary" />,
        title: "Método Comprovado",
        description: "Siga um passo a passo simples e eficaz, desenvolvido por especialistas."
    }
]

export function BenefitsSection() {
    return (
        <section id="benefits" className="w-full py-12 md:py-24 lg:py-32 bg-secondary">
            <div className="container mx-auto px-4 md:px-6">
                <div className="flex flex-col items-center space-y-4 text-center">
                    <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">Para Quem é o RejuvaShape?</h2>
                    <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed">
                        Se você se identifica com qualquer um destes pontos, nosso programa foi feito para você.
                    </p>
                </div>
                <div className="mx-auto mt-12 grid gap-8 sm:grid-cols-2">
                    {benefits.map((benefit, index) => (
                        <div key={index} className="flex items-start gap-4">
                            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                                {benefit.icon}
                            </div>
                            <div>
                                <h3 className="text-lg font-bold">{benefit.title}</h3>
                                <p className="text-muted-foreground">{benefit.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
