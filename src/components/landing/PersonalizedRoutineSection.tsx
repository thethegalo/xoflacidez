import { PersonalizedRoutineForm } from "@/components/personalized-routine-form";

export function PersonalizedRoutineSection() {
  return (
    <section id="ai-assistant" className="w-full py-12 md:py-24 lg:py-32 bg-secondary">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-4 inline-block rounded-lg bg-primary px-3 py-1 text-sm text-primary-foreground">
            Assistente IA
          </div>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">
            Receba uma Rotina Personalizada
          </h2>
          <p className="mt-4 text-muted-foreground md:text-xl/relaxed">
            Nossa inteligência artificial cria um plano sob medida para você. Preencha os campos abaixo para gerar sua rotina de alimentação, exercícios e massagens para combater a flacidez.
          </p>
        </div>
        <div className="mx-auto mt-12 max-w-4xl">
          <PersonalizedRoutineForm />
        </div>
      </div>
    </section>
  );
}
