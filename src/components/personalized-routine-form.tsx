"use client";

import { useFormState, useFormStatus } from "react-dom";
import { getPersonalizedRoutine, type FormState } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Bot, Loader, AlertCircle, Sparkles, Utensils, Dumbbell, Hand } from "lucide-react";
import { useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import { Label } from "./ui/label";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full" size="lg">
      {pending ? (
        <>
          <Loader className="mr-2 h-4 w-4 animate-spin" />
          Gerando sua rotina...
        </>
      ) : (
        <>
          <Sparkles className="mr-2 h-4 w-4" />
          Gerar Minha Rotina
        </>
      )}
    </Button>
  );
}

export function PersonalizedRoutineForm() {
    const initialState: FormState = { message: 'idle' };
    const [state, formAction] = useFormState(getPersonalizedRoutine, initialState);
    const { toast } = useToast();

    useEffect(() => {
        if (state.message === 'error' && state.issues) {
            toast({
                variant: 'destructive',
                title: "Erro de validação",
                description: state.issues.join('\n'),
            })
        }
    }, [state, toast]);

    if (state.message === 'success' && state.data) {
        return (
            <Card className="bg-background/70">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-primary">
                        <Bot className="h-6 w-6" />
                        Sua Rotina Personalizada está Pronta!
                    </CardTitle>
                    <CardDescription>{state.data.overallSummary}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="space-y-2">
                        <h3 className="font-semibold text-lg flex items-center gap-2"><Dumbbell className="h-5 w-5 text-primary" />Exercícios Direcionados</h3>
                        <p className="text-muted-foreground whitespace-pre-line">{state.data.targetedExercises}</p>
                    </div>
                     <div className="space-y-2">
                        <h3 className="font-semibold text-lg flex items-center gap-2"><Utensils className="h-5 w-5 text-primary" />Conselhos Alimentares</h3>
                        <p className="text-muted-foreground whitespace-pre-line">{state.data.dietaryAdvice}</p>
                    </div>
                    <div className="space-y-2">
                        <h3 className="font-semibold text-lg flex items-center gap-2"><Hand className="h-5 w-5 text-primary" />Técnicas de Massagem</h3>
                        <p className="text-muted-foreground whitespace-pre-line">{state.data.massageTechniques}</p>
                    </div>
                </CardContent>
            </Card>
        );
    }
  
    return (
        <Card className="bg-background/70">
            <CardContent className="p-6">
                <form action={formAction} className="space-y-6">
                    <div className="space-y-2">
                        <Label htmlFor="userGoals" className="text-base">Seus Objetivos</Label>
                        <Textarea
                            id="userGoals"
                            name="userGoals"
                            placeholder="Ex: Reduzir a flacidez na barriga e nos braços após a gravidez, tonificar a pele..."
                            required
                            rows={4}
                        />
                    </div>
                    <div className="space-y-2">
                         <Label htmlFor="bodyCharacteristics" className="text-base">Suas Características Corporais</Label>
                        <Textarea
                            id="bodyCharacteristics"
                            name="bodyCharacteristics"
                            placeholder="Ex: Tenho 35 anos, pouco tempo para exercícios, pele seca, perdi 10kg recentemente..."
                            required
                            rows={4}
                        />
                    </div>
                    {state.message === 'error' && state.issues && (
                         <Alert variant="destructive">
                            <AlertCircle className="h-4 w-4" />
                            <AlertTitle>Erro no Formulário</AlertTitle>
                            <AlertDescription>
                                <ul className="list-disc pl-5">
                                    {state.issues.map((issue, index) => <li key={index}>{issue}</li>)}
                                </ul>
                            </AlertDescription>
                        </Alert>
                    )}
                    <SubmitButton />
                </form>
            </CardContent>
        </Card>
    );
}
