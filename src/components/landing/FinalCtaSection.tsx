import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";

export function FinalCtaSection() {
    return (
        <section id="enroll" className="w-full py-12 md:py-24 lg:py-32 bg-gradient-to-tr from-primary to-green-400 text-primary-foreground">
            <div className="container mx-auto grid items-center justify-center gap-4 px-4 text-center md:px-6">
                <div className="space-y-3">
                    <h2 className="text-3xl font-bold tracking-tighter md:text-4xl/tight font-headline">
                        Pronta para Remodelar seu Corpo?
                    </h2>
                    <p className="mx-auto max-w-[600px] text-primary-foreground/80 md:text-xl/relaxed">
                        Chega de se sentir insegura com a flacidez. Dê o primeiro passo hoje para conquistar o corpo firme e tonificado que você deseja e merece.
                    </p>
                </div>
                <div className="mx-auto w-full max-w-sm space-y-2">
                    <Button asChild size="lg" className="w-full bg-accent text-accent-foreground hover:bg-accent/90 shadow-lg text-lg py-7 group animate-pulse">
                        <a href="https://lastlink.com/p/C800B12E6/checkout-payment">
                            <Sparkles className="mr-2 h-5 w-5" />
                            <span>SIM, EU QUERO APROVEITAR!</span>
                            <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                        </a>
                    </Button>
                    <p className="text-xs text-primary-foreground/70">
                        Compra segura e acesso imediato. Garantia de 7 dias.
                    </p>
                </div>
            </div>
        </section>
    );
}
