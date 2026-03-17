import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
  } from "@/components/ui/accordion";
  
const faqs = [
    {
      question: "Em quanto tempo vejo os resultados?",
      answer: "Muitas de nossas alunas relatam sentir a pele mais firme e notar uma melhora na aparência da flacidez nas primeiras 4 semanas. Os resultados podem variar, mas a consistência é a chave para uma transformação significativa."
    },
    {
      question: "Preciso de equipamentos de academia?",
      answer: "Não! O programa RejuvaShape foi desenvolvido para ser feito em casa, utilizando principalmente o peso do corpo e itens domésticos simples que você já possui. É acessível e prático para qualquer rotina."
    },
    {
      question: "O programa serve para quem acabou de ter bebê?",
      answer: "Sim, o programa é excelente para a recuperação pós-parto, ajudando a tonificar a musculatura abdominal e a melhorar a flacidez da pele na região. No entanto, recomendamos sempre que você consulte seu médico antes de iniciar qualquer nova rotina de exercícios."
    },
    {
      question: "Tenho acesso ao programa por quanto tempo?",
      answer: "Ao se inscrever, você terá acesso vitalício a todo o conteúdo do programa RejuvaShape, incluindo todas as futuras atualizações e novos módulos. Você pode fazer no seu ritmo, quando e onde quiser."
    },
    {
      question: "E se eu não gostar ou não tiver resultados?",
      answer: "Sua satisfação é nossa prioridade. Oferecemos uma garantia incondicional de 7 dias. Se por qualquer motivo você não ficar satisfeita com o programa, basta nos enviar um e-mail dentro desse período para receber o reembolso total do seu investimento."
    }
]

export function FaqSection() {
    return (
        <section id="faq" className="w-full py-12 md:py-24 lg:py-32 bg-secondary">
            <div className="container mx-auto px-4 md:px-6">
                <div className="mx-auto max-w-3xl text-center">
                    <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">
                        Dúvidas Frequentes
                    </h2>
                    <p className="mt-4 text-muted-foreground md:text-xl/relaxed">
                        Encontre aqui as respostas para as perguntas mais comuns sobre o programa RejuvaShape.
                    </p>
                </div>
                <div className="mx-auto mt-12 max-w-3xl">
                    <Accordion type="single" collapsible className="w-full">
                        {faqs.map((faq, index) => (
                            <AccordionItem value={`item-${index}`} key={index}>
                                <AccordionTrigger className="text-left font-semibold hover:no-underline">
                                    {faq.question}
                                </AccordionTrigger>
                                <AccordionContent className="text-muted-foreground">
                                    {faq.answer}
                                </AccordionContent>
                            </AccordionItem>
                        ))}
                    </Accordion>
                </div>
            </div>
        </section>
    );
}
