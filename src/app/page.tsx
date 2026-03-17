import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Check } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function CellulitePage() {
    const checklistItems = [
        "Reduz a flacidez visivelmente",
        "Melhora a elasticidade da pele",
        "Resultados rápidos e seguros",
        "Ebook 100% Natural com Resultados Comprovados",
        "Garantia incondicional de 7 dias",
        "Suporte no Whatsapp"
    ];

    const beforeAfterImage = PlaceHolderImages.find(img => img.id === 'celulite-before-after');

    return (
        <div className="bg-background min-h-screen">
            <main className="container mx-auto max-w-2xl py-8 px-4 font-sans">
                <div className="bg-destructive text-destructive-foreground text-center font-black p-2 text-lg uppercase">
                    NÃO COMETA O MAIOR ERRO AGORA!
                </div>
                <div className="text-center py-4 border-x border-b border-border">
                    <p className="underline text-foreground/80 font-semibold">Garanta Acesso Vitalício + Bônus</p>
                    <p className="text-xl font-bold mt-2 text-foreground">
                        Exclusivos de <span className="line-through text-muted-foreground">R$57,00</span> por <span className="text-primary font-black">R$16,90!</span>
                    </p>
                </div>

                <div className="text-center my-8">
                    <h1 className="text-4xl font-black text-foreground tracking-tight uppercase">Diga adeus à flacidez!</h1>
                    <p className="text-lg text-muted-foreground mt-1">Pele mais firme e jovem em poucos dias com XoFlacidez</p>
                </div>

                {beforeAfterImage && (
                    <div className="relative w-full max-w-md mx-auto my-8">
                        <Image
                            src={beforeAfterImage.imageUrl}
                            alt={beforeAfterImage.description}
                            width={600}
                            height={750}
                            className="rounded-lg shadow-md"
                            data-ai-hint={beforeAfterImage.imageHint}
                        />
                    </div>
                )}


                <div className="text-center my-10">
                    <h2 className="text-2xl font-extrabold text-foreground">Apenas Aqui e AGORA, Por</h2>
                    <h2 className="text-3xl font-extrabold text-foreground">Apenas <span className="text-primary font-black">R$16,90!</span> Você Recebe:</h2>
                </div>

                <div className="space-y-4 my-8">
                    {checklistItems.map((item, index) => (
                        <div key={index} className="flex items-start gap-3">
                            <div className="bg-primary rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 mt-0.5">
                                <Check className="h-4 w-4 text-primary-foreground" />
                            </div>
                            <span className="text-foreground/90 text-base">{item}</span>
                        </div>
                    ))}
                </div>

                <div className="my-8">
                    <Button asChild size="lg" className="w-full h-16 bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-2xl animate-pulse">
                        <a href="https://lastlink.com/p/C800B12E6/checkout-payment">
                            Garanta já o seu XoFlacidez!
                        </a>
                    </Button>
                </div>
            </main>
        </div>
    );
}
