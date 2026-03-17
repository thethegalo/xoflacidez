import Image from "next/image";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { ArrowRight, Check, Sparkles } from "lucide-react";

export function HeroSection() {
    const authorImage = PlaceHolderImages.find(img => img.id === 'program-author');

    return (
        <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48 bg-secondary/50">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
                    <div className="flex flex-col justify-center space-y-4">
                        <div className="space-y-4">
                            <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none font-headline animate-fade-in-down">
                                Diga Adeus à Flacidez e Olá para um Corpo Firme e Tonificado
                            </h1>
                            <p className="max-w-[600px] text-muted-foreground md:text-xl animate-fade-in-down delay-100">
                                Descubra o método RejuvaShape, a solução completa e definitiva para combater a flacidez corporal, recuperar sua autoestima e se sentir confiante novamente.
                            </p>
                        </div>
                        <ul className="grid gap-2 py-4 animate-fade-in-up delay-200">
                            <li className="flex items-center gap-2">
                                <Check className="h-5 w-5 text-primary" />
                                <span>Protocolos para fazer em casa</span>
                            </li>
                            <li className="flex items-center gap-2">
                                <Check className="h-5 w-5 text-primary" />
                                <span>Resultados visíveis em semanas</span>
                            </li>
                            <li className="flex items-center gap-2">
                                <Check className="h-5 w-5 text-primary" />
                                <span>Acompanhamento e suporte</span>
                            </li>
                        </ul>
                        <div className="flex flex-col gap-2 min-[400px]:flex-row animate-fade-in-up delay-300">
                            <Button asChild size="lg" className="group bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg">
                                <a href="#enroll">
                                    <span>SIM, EU QUERO APROVEITAR!</span>
                                    <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                                </a>
                            </Button>
                        </div>
                    </div>
                    {authorImage && (
                        <div className="relative animate-fade-in-right delay-200">
                           <div className="absolute -inset-2 bg-gradient-to-tr from-primary to-accent rounded-full opacity-20 blur-3xl"></div>
                           <Image
                                src={authorImage.imageUrl}
                                alt={authorImage.description}
                                width={550}
                                height={550}
                                className="mx-auto aspect-square overflow-hidden rounded-full object-cover sm:w-full lg:order-last"
                                data-ai-hint={authorImage.imageHint}
                            />
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}
