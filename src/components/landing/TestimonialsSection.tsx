import Image from 'next/image';
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Star } from 'lucide-react';

const testimonials = [
  {
    name: "Juliana S.",
    location: "São Paulo, SP",
    text: "Eu não acreditava que seria possível melhorar a flacidez da minha barriga depois de duas gestações. O RejuvaShape me provou o contrário! Em 2 meses, a diferença é incrível. Minha autoestima está nas nuvens!",
    imageId: "testimonial-1"
  },
  {
    name: "Carla M.",
    location: "Belo Horizonte, MG",
    text: "O programa é muito fácil de seguir e os exercícios são ótimos para fazer em casa. Sinto meu corpo muito mais firme e a aparência da minha pele melhorou demais, principalmente nos braços e coxas.",
    imageId: "testimonial-2"
  },
  {
    name: "Fernanda L.",
    location: "Rio de Janeiro, RJ",
    text: "Depois que perdi peso, fiquei com muita flacidez. Estava quase desistindo quando encontrei o RejuvaShape. Foi a melhor coisa que fiz! Recuperei a firmeza da pele e a confiança para usar biquíni de novo.",
    imageId: "testimonial-3"
  }
];

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Amado por Mulheres Reais</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                    Veja o que nossas alunas estão dizendo sobre a transformação com o RejuvaShape.
                </p>
            </div>
        </div>
        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full max-w-4xl mx-auto mt-12"
        >
          <CarouselContent>
            {testimonials.map((testimonial, index) => {
              const image = PlaceHolderImages.find(img => img.id === testimonial.imageId);
              return (
                <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                  <div className="p-1">
                    <Card className="h-full flex flex-col">
                      <CardContent className="flex flex-1 flex-col items-center justify-center p-6 text-center">
                        {image && (
                          <Image
                            src={image.imageUrl}
                            alt={`Foto de ${testimonial.name}`}
                            width={80}
                            height={80}
                            className="rounded-full mb-4"
                            data-ai-hint={image.imageHint}
                          />
                        )}
                        <p className="text-sm text-muted-foreground italic">"{testimonial.text}"</p>
                        <div className="mt-4">
                           <div className="flex justify-center text-accent">
                                <Star className="h-5 w-5 fill-current" />
                                <Star className="h-5 w-5 fill-current" />
                                <Star className="h-5 w-5 fill-current" />
                                <Star className="h-5 w-5 fill-current" />
                                <Star className="h-5 w-5 fill-current" />
                            </div>
                            <p className="font-semibold mt-2">{testimonial.name}</p>
                            <p className="text-xs text-muted-foreground">{testimonial.location}</p>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
              );
            })}
          </CarouselContent>
          <CarouselPrevious className="hidden sm:flex" />
          <CarouselNext className="hidden sm:flex" />
        </Carousel>
      </div>
    </section>
  );
}
