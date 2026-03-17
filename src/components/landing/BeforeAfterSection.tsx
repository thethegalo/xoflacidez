import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export function BeforeAfterSection() {
    const beforeImage = PlaceHolderImages.find(img => img.id === 'before-image');
    const afterImage = PlaceHolderImages.find(img => img.id === 'after-image');

    return (
        <section id="results" className="w-full py-12 md:py-24 lg:py-32">
            <div className="container mx-auto px-4 md:px-6">
                <div className="flex flex-col items-center justify-center space-y-4 text-center">
                    <div className="space-y-2">
                        <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">Resultados Reais</div>
                        <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Veja a Transformação</h2>
                        <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                            Nossas alunas alcançam resultados visíveis e duradouros. A próxima a ter um corpo mais firme e tonificado pode ser você.
                        </p>
                    </div>
                </div>
                <div className="mx-auto mt-12 grid max-w-5xl items-center gap-6 lg:grid-cols-2 lg:gap-12">
                    {beforeImage && (
                        <Card className="overflow-hidden animate-in fade-in-50 duration-500">
                            <CardHeader>
                                <CardTitle className="text-center text-2xl font-bold text-destructive">ANTES</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="aspect-[3/4] relative">
                                    <Image
                                        src={beforeImage.imageUrl}
                                        alt={beforeImage.description}
                                        fill
                                        className="object-cover rounded-md"
                                        data-ai-hint={beforeImage.imageHint}
                                    />
                                </div>
                            </CardContent>
                        </Card>
                    )}
                    {afterImage && (
                         <Card className="overflow-hidden animate-in fade-in-50 delay-200 duration-500">
                            <CardHeader>
                                <CardTitle className="text-center text-2xl font-bold text-primary">DEPOIS</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="aspect-[3/4] relative">
                                    <Image
                                        src={afterImage.imageUrl}
                                        alt={afterImage.description}
                                        fill
                                        className="object-cover rounded-md"
                                        data-ai-hint={afterImage.imageHint}
                                    />
                                </div>
                            </CardContent>
                        </Card>
                    )}
                </div>
            </div>
        </section>
    );
}
