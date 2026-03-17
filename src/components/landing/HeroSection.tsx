import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function HeroSection() {
    return (
        <section id="home" className="w-full py-20 md:py-32 lg:py-40 bg-secondary/50">
            <div className="container mx-auto flex flex-col items-center justify-center gap-6 px-4 text-center md:px-6">
                <div className="space-y-4">
                    <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl font-headline">
                        Protocolo RejuvaShape
                    </h1>
                    <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl/relaxed">
                        O Fim da Flacidez e da Gordura Localizada
                    </p>
                </div>
                <div className="flex flex-col items-center gap-3">
                    <Button asChild size="lg" className="group bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg text-base md:text-lg px-10 py-7">
                        <a href="#enroll">
                            <span>QUERO MEU CORPO FIRME</span>
                            <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                        </a>
                    </Button>
                    <p className="text-sm text-muted-foreground">
                        Resultados visíveis em 21 dias sem sair de casa
                    </p>
                </div>
            </div>
        </section>
    );
}
